/**
 * 统一设置中心（平台底座）e2e：
 * 三个 Tab 可见与切换、系统参数新增/表单一校验、内置参数不可删提示、通知模板占位符与渲染预览。
 *
 * ⚠️ 必须通过 `bash scripts/run-e2e.sh settings` 运行（独立内存库），
 * 不要对着持久化库跑管理类用例。
 */
import { test, expect } from '@playwright/test'
import { login } from './helpers/auth.js'

const PAGE = '/platform/settings'

async function openSettings(page) {
  await login(page)
  await page.goto(PAGE)
  await expect(page.locator('[data-testid="settings-tabs"]')).toBeVisible({ timeout: 10000 })
}

test.describe('设置中心', () => {
  test('三个 Tab 可见并可切换到数据字典', async ({ page }) => {
    await openSettings(page)

    // 系统参数（默认 Tab）
    await expect(page.locator('[data-testid="settings-config-table"]')).toBeVisible({ timeout: 10000 })

    // 数据字典：复用既有 dict-manager 能力
    await page.click('[data-testid="settings-tab-dict"]')
    await expect(page.locator('button:has-text("新增字典")')).toBeVisible({ timeout: 10000 })

    // 通知模板
    await page.click('[data-testid="settings-tab-template"]')
    await expect(page.locator('[data-testid="settings-template-table"]')).toBeVisible({ timeout: 10000 })
  })

  test('新增参数并校验必填与键唯一', async ({ page }) => {
    await openSettings(page)
    await page.click('[data-testid="settings-config-add"]')

    const dialog = page.locator('[data-testid="settings-config-dialog"]')
    await expect(dialog).toBeVisible({ timeout: 10000 })

    // 不填直接提交 → 必填校验提示
    await page.click('[data-testid="settings-config-submit"]')
    await expect(dialog.locator('text=参数键不能为空')).toBeVisible({ timeout: 5000 })
    await expect(dialog.locator('text=参数名称不能为空')).toBeVisible({ timeout: 5000 })

    const key = `e2e.param.${Date.now()}`
    await dialog.locator('[data-testid="settings-config-key"]').fill(key)
    await dialog.locator('[data-testid="settings-config-name"]').fill('E2E参数')
    await dialog.locator('[data-testid="settings-config-value"]').fill('hello')
    await page.click('[data-testid="settings-config-submit"]')

    await expect(dialog).toBeHidden({ timeout: 10000 })
    await expect(page.locator('[data-testid="settings-config-table"]')).toContainText(key, { timeout: 10000 })

    // 键唯一校验：同一 key 再建一次
    await page.click('[data-testid="settings-config-add"]')
    await expect(dialog).toBeVisible({ timeout: 10000 })
    await dialog.locator('[data-testid="settings-config-key"]').fill(key)
    await dialog.locator('[data-testid="settings-config-name"]').fill('重复参数')
    await dialog.locator('[data-testid="settings-config-value"]').fill('x')
    await page.click('[data-testid="settings-config-submit"]')
    await expect(dialog.locator('text=参数键已存在')).toBeVisible({ timeout: 5000 })

    await page.click('button:has-text("取消")')
  })

  test('内置参数不可删除并给出提示', async ({ page }) => {
    await openSettings(page)

    const row = page.locator('[data-testid="settings-config-table"] tr', { hasText: 'platform.name' })
    await expect(row).toBeVisible({ timeout: 10000 })
    await expect(row.locator('[data-testid="settings-config-builtin-tag"]')).toBeVisible()

    await row.locator('button:has-text("删除")').click()
    await expect(page.locator('.el-message').last()).toContainText('内置参数不允许删除', { timeout: 5000 })
  })

  test('通知模板占位符提示与渲染预览', async ({ page }) => {
    await openSettings(page)
    await page.click('[data-testid="settings-tab-template"]')
    await page.click('[data-testid="settings-template-add"]')

    const dialog = page.locator('[data-testid="settings-template-dialog"]')
    await expect(dialog).toBeVisible({ timeout: 10000 })

    const key = `e2e.template.${Date.now()}`
    await dialog.locator('[data-testid="settings-template-key"]').fill(key)
    await dialog.locator('[data-testid="settings-template-title"]').fill('{{businessKey}} 审批通知')
    await dialog.locator('[data-testid="settings-template-body"]').fill('您好 {{businessKey}}，金额 {{amount}}')

    // 占位符提示
    await expect(page.locator('[data-testid="settings-template-placeholders"]')).toContainText('businessKey', { timeout: 5000 })

    // 预览渲染：默认变量里 businessKey=示例业务
    await page.click('[data-testid="settings-template-preview-btn"]')
    await expect(page.locator('[data-testid="settings-template-preview-result"]')).toContainText('示例业务', { timeout: 10000 })

    // 保存后回到列表
    await page.click('[data-testid="settings-template-submit"]')
    await expect(dialog).toBeHidden({ timeout: 10000 })
    await expect(page.locator('[data-testid="settings-template-table"]')).toContainText(key, { timeout: 10000 })
  })
})
