/**
 * 审批矩阵（平台底座）e2e：
 * 列表可见、新增规则、表单校验提示、删除规则。
 *
 * ⚠️ 必须通过 `bash scripts/run-e2e.sh approval-matrix` 运行（独立内存库），
 * 不要对着持久化库跑管理类用例。
 */
import { test, expect } from '@playwright/test'
import { login } from './helpers/auth.js'

const PAGE = '/platform/approval-matrix'

function uniqueName(prefix = 'E2E审批矩阵') {
  return `${prefix}-${Date.now()}`
}

async function openMatrix(page) {
  await login(page)
  await page.goto(PAGE)
  await expect(page.locator('[data-testid="approval-matrix-table"]')).toBeVisible({ timeout: 10000 })
}

/** 在已打开的弹窗里填写名称与首个审批节点标识 */
async function fillRule(page, name) {
  const dialog = page.locator('[data-testid="approval-matrix-dialog"]')
  await expect(dialog).toBeVisible({ timeout: 10000 })
  await dialog.locator('input[placeholder="请输入规则名称"]').fill(name)
  await dialog.locator('input[placeholder="角色码或用户ID"]').first().fill('manager')
}

test.describe('审批矩阵', () => {
  test('列表页面可见并可新增规则', async ({ page }) => {
    await openMatrix(page)
    await expect(page.locator('text=审批矩阵').first()).toBeVisible()

    const name = uniqueName()
    await page.click('[data-testid="approval-matrix-add"]')
    await fillRule(page, name)
    await page.click('[data-testid="approval-matrix-submit"]')

    const dialog = page.locator('[data-testid="approval-matrix-dialog"]')
    await expect(dialog).toBeHidden({ timeout: 10000 })
    await expect(page.locator('[data-testid="approval-matrix-table"]')).toContainText(name, { timeout: 10000 })
  })

  test('名称必填校验提示', async ({ page }) => {
    await openMatrix(page)
    await page.click('[data-testid="approval-matrix-add"]')

    const dialog = page.locator('[data-testid="approval-matrix-dialog"]')
    await expect(dialog).toBeVisible({ timeout: 10000 })
    // 不填名称直接提交
    await page.click('[data-testid="approval-matrix-submit"]')

    await expect(dialog.locator('text=规则名称不能为空')).toBeVisible({ timeout: 5000 })
  })

  test('金额下限大于上限时校验提示', async ({ page }) => {
    await openMatrix(page)
    await page.click('[data-testid="approval-matrix-add"]')

    const dialog = page.locator('[data-testid="approval-matrix-dialog"]')
    await expect(dialog).toBeVisible({ timeout: 10000 })
    await dialog.locator('input[placeholder="请输入规则名称"]').fill(uniqueName('E2E金额校验'))
    await dialog.locator('input[placeholder="角色码或用户ID"]').first().fill('manager')

    // 金额输入框：通过 label 定位下限/上限
    const minInput = dialog.locator('.el-form-item:has-text("金额下限") input')
    const maxInput = dialog.locator('.el-form-item:has-text("金额上限") input')
    await expect(minInput.first()).toBeVisible({ timeout: 5000 })
    await minInput.first().fill('100')
    await maxInput.first().fill('50')
    await maxInput.first().blur()

    await expect(dialog.locator('text=金额下限不能大于金额上限')).toBeVisible({ timeout: 5000 })

    // 清理：关闭弹窗
    await page.click('button:has-text("取消")')
  })

  test('删除规则', async ({ page }) => {
    await openMatrix(page)

    const name = uniqueName('E2E待删除')
    await page.click('[data-testid="approval-matrix-add"]')
    await fillRule(page, name)
    await page.click('[data-testid="approval-matrix-submit"]')
    await expect(page.locator('[data-testid="approval-matrix-dialog"]')).toBeHidden({ timeout: 10000 })

    const row = page.locator('[data-testid="approval-matrix-table"] tr', { hasText: name })
    await expect(row).toBeVisible({ timeout: 10000 })
    await row.locator('button:has-text("删除")').click()

    const confirmBtn = page.locator('.el-message-box__btns button:has-text("确定")')
    await expect(confirmBtn).toBeVisible({ timeout: 5000 })
    await confirmBtn.click()

    await expect(page.locator('[data-testid="approval-matrix-table"]')).not.toContainText(name, { timeout: 10000 })
  })
})
