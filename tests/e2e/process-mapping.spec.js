/**
 * 流程映射（平台底座）e2e：
 * 列表可见、新增映射、必填校验、同业务类型重复默认映射提示、删除。
 *
 * ⚠️ 必须通过 `bash scripts/run-e2e.sh process-mapping` 运行（独立内存库）。
 * ⚠️ 不使用 waitForLoadState('networkidle')：本应用有后台请求，networkidle 可能长时间不成立。
 *    统一用「等待具体元素可见」的确定性断言。
 */
import { test, expect } from '@playwright/test'
import { login } from './helpers/auth.js'

const PAGE = '/platform/process-mapping'

function uniqueType(prefix = 'E2E_PM') {
  return `${prefix}_${Date.now()}`
}

async function openPage(page) {
  await login(page)
  await page.goto(PAGE)
  await expect(page.locator('[data-testid="process-definitions-table"]')).toBeVisible({ timeout: 10000 })
  await expect(page.locator('[data-testid="process-mapping-table"]')).toBeVisible({ timeout: 10000 })
}

/** 在映射弹窗内选择第一个已部署的流程定义 */
async function selectFirstDefinition(page) {
  const dialog = page.locator('[data-testid="process-mapping-dialog"]')
  await dialog.locator('.el-select').click()
  const option = page.locator('.el-select-dropdown__item:visible').first()
  await expect(option).toBeVisible({ timeout: 5000 })
  await option.click()
}

async function fillMappingForm(page, bizType, name, asDefault) {
  await page.click('[data-testid="process-mapping-add"]')
  const dialog = page.locator('[data-testid="process-mapping-dialog"]')
  await expect(dialog).toBeVisible({ timeout: 10000 })
  await dialog.getByRole('textbox', { name: '业务类型' }).fill(bizType)
  await dialog.getByRole('textbox', { name: '映射名称' }).fill(name)
  await selectFirstDefinition(page)
  if (asDefault) {
    await dialog.locator('.el-form-item', { hasText: '默认映射' }).locator('.el-switch').click()
  }
  return dialog
}

async function createMapping(page, bizType, name, asDefault = false) {
  const dialog = await fillMappingForm(page, bizType, name, asDefault)
  await page.click('[data-testid="process-mapping-submit"]')
  await expect(dialog).toBeHidden({ timeout: 10000 })
}

/** 通过 API 清理指定业务类型的映射，避免影响后续用例 */
async function cleanupBizType(page, bizType) {
  const token = await page.evaluate(() => localStorage.getItem('token'))
  const headers = { Authorization: `Bearer ${token}` }
  const res = await page.request.get('/api/platform/process/mappings', { headers })
  if (!res.ok()) return
  const body = await res.json()
  const list = Array.isArray(body) ? body : (body && body.data) || []
  for (const item of list.filter((m) => m.bizType === bizType)) {
    await page.request.delete(`/api/platform/process/mappings/${item.id}`, { headers })
  }
}

test.describe('流程映射', () => {
  test('列表可见并展示已部署流程定义', async ({ page }) => {
    await openPage(page)
    await expect(page.locator('[data-testid="process-definitions-table"]')).toContainText('contractApproval', {
      timeout: 10000
    })
    await expect(page.locator('[data-testid="process-mapping-table"]')).toBeVisible()
  })

  test('业务类型必填校验提示', async ({ page }) => {
    await openPage(page)
    await page.click('[data-testid="process-mapping-add"]')
    const dialog = page.locator('[data-testid="process-mapping-dialog"]')
    await expect(dialog).toBeVisible({ timeout: 10000 })

    await page.click('[data-testid="process-mapping-submit"]')
    await expect(dialog.locator('text=业务类型不能为空')).toBeVisible({ timeout: 5000 })

    await page.click('button:has-text("取消")')
  })

  test('新增映射后列表可见并可删除', async ({ page }) => {
    await openPage(page)
    const bizType = uniqueType('E2E_PM')
    const name = `E2E流程映射-${Date.now()}`
    try {
      await createMapping(page, bizType, name)

      const row = page.locator('[data-testid="process-mapping-table"] tr', { hasText: name })
      await expect(row).toBeVisible({ timeout: 10000 })

      await row.locator('button:has-text("删除")').click()
      const confirmBtn = page.locator('.el-message-box__btns button:has-text("确定")')
      await expect(confirmBtn).toBeVisible({ timeout: 5000 })
      await confirmBtn.click()

      await expect(page.locator('[data-testid="process-mapping-table"]')).not.toContainText(name, {
        timeout: 10000
      })
    } finally {
      await cleanupBizType(page, bizType)
    }
  })

  test('同一业务类型重复默认映射给出提示', async ({ page }) => {
    await openPage(page)
    const bizType = uniqueType('E2E_PM_DUP')
    try {
      // 第一条：置为默认
      await createMapping(page, bizType, `E2E默认映射-${Date.now()}`, true)
      await expect(page.locator('[data-testid="process-mapping-table"]')).toContainText(bizType, {
        timeout: 10000
      })

      // 第二条：同 bizType 且默认 → 表单校验明确报错
      const dialog = await fillMappingForm(page, bizType, `E2E重复默认-${Date.now()}`, true)
      await page.click('[data-testid="process-mapping-submit"]')

      await expect(dialog.locator('text=同一业务类型下只允许一个默认映射')).toBeVisible({ timeout: 5000 })
      await expect(dialog).toBeVisible()

      await page.click('button:has-text("取消")')
    } finally {
      await cleanupBizType(page, bizType)
    }
  })
})
