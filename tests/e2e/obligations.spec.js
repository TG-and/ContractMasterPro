/**
 * 合同义务与续约管理 e2e：
 * 义务 Tab 加载 / 新增义务 / 周期义务完成后提示生成下一期 / 逾期红色状态 /
 * 续约 Tab 执行续约 / 工作台「合同待办」展示即将到期项。
 *
 * ⚠️ 必须通过 `bash scripts/run-e2e.sh obligations` 运行（独立内存库）。
 *
 * 约定：
 * - 不使用 waitForLoadState('networkidle')。
 * - el-select 点击 .el-select 包装层，选项用可见下拉项按文本定位。
 * - 对抽屉关闭等中间态使用有界且不抛错的等待。
 */
import { test, expect } from '@playwright/test'
import { login } from './helpers/auth.js'

const CONTRACT_ID = 1

function addDays(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}

async function openObligationTab(page) {
  await login(page)
  await page.goto(`/contracts/${CONTRACT_ID}`)
  const tab = page.locator('[data-testid="tab-obligation"]')
  await expect(tab).toBeVisible({ timeout: 15000 })
  await tab.click()
  await expect(page.locator('[data-testid="obligation-panel"]')).toBeVisible({ timeout: 10000 })
  await expect(page.locator('[data-testid="obligation-table"]')).toBeVisible({ timeout: 10000 })
}

async function openRenewalTab(page) {
  await login(page)
  await page.goto(`/contracts/${CONTRACT_ID}`)
  const tab = page.locator('[data-testid="tab-renewal"]')
  await expect(tab).toBeVisible({ timeout: 15000 })
  await tab.click()
  await expect(page.locator('[data-testid="renewal-panel"]')).toBeVisible({ timeout: 10000 })
  await expect(page.locator('[data-testid="renewal-table"]')).toBeVisible({ timeout: 10000 })
}

async function pickOption(page, text) {
  const option = page.locator('.el-select-dropdown__item:visible', { hasText: text }).first()
  await expect(option).toBeVisible({ timeout: 5000 })
  await option.click()
}

async function fillDate(drawer, selector, value) {
  const input = drawer.locator(`${selector} input`).first()
  await input.click()
  await input.fill(value)
  await input.press('Enter')
}

async function createObligation(page, { title, dueDate, recurrence }) {
  await page.click('[data-testid="obligation-add"]')
  const drawer = page.locator('.el-drawer:visible')
  await expect(drawer).toBeVisible({ timeout: 10000 })

  await drawer.locator('.obligation-form-title input').fill(title)
  await fillDate(drawer, '.obligation-form-due', dueDate)

  if (recurrence) {
    await drawer.locator('.obligation-form-recurrence .el-select').click()
    await pickOption(page, recurrence)
  }

  await page.click('[data-testid="obligation-submit"]')
  await expect(drawer).toBeHidden({ timeout: 10000 })
}

test.describe('合同义务与续约管理', () => {
  test('合同详情页义务 Tab 正常加载列表与筛选', async ({ page }) => {
    await openObligationTab(page)

    await expect(page.locator('[data-testid="obligation-add"]')).toBeVisible()
    // 注意: 这三个 class 直接写在 el-select 上，渲染后与 .el-select 是**同一个元素**，
    // 因此必须用复合选择器 .el-select.xxx；写成 ".xxx .el-select"（后代）永远匹配不到。
    await expect(page.locator('.el-select.obligation-filter-status')).toBeVisible()
    await expect(page.locator('.el-select.obligation-filter-type')).toBeVisible()
    await expect(page.locator('.el-select.obligation-filter-overdue')).toBeVisible()
  })

  test('新增义务后出现在台账列表', async ({ page }) => {
    await openObligationTab(page)

    const title = `E2E付款义务-${Date.now()}`
    await createObligation(page, { title, dueDate: addDays(7) })

    const row = page.locator('[data-testid="obligation-table"] tr', { hasText: title })
    await expect(row).toBeVisible({ timeout: 10000 })
    await expect(row).toContainText('付款')
  })

  test('周期义务标记完成后提示已生成下一期', async ({ page }) => {
    await openObligationTab(page)

    const title = `E2E周期义务-${Date.now()}`
    await createObligation(page, { title, dueDate: addDays(10), recurrence: '每月' })

    const row = page.locator('[data-testid="obligation-table"] tr', { hasText: title })
    await expect(row).toBeVisible({ timeout: 10000 })
    await row.locator('.obligation-complete').click()

    const dialog = page.locator('.el-dialog:visible')
    await expect(dialog).toBeVisible({ timeout: 10000 })
    await dialog.locator('.obligation-complete-note textarea').fill('E2E 完成说明')
    await page.click('[data-testid="obligation-complete-submit"]')

    await expect(page.locator('.el-message').last()).toContainText('已生成下一期义务', { timeout: 10000 })
  })

  test('逾期义务以红色状态标签展示', async ({ page }) => {
    await openObligationTab(page)

    const title = `E2E逾期义务-${Date.now()}`
    await createObligation(page, { title, dueDate: '2020-01-01' })

    const row = page.locator('[data-testid="obligation-table"] tr', { hasText: title })
    await expect(row).toBeVisible({ timeout: 10000 })
    const tag = row.locator('.obligation-status-tag')
    await expect(tag).toContainText('已逾期')
    await expect(tag).toHaveClass(/el-tag--danger/)
  })

  test('续约 Tab 新增并执行续约后展示新到期日', async ({ page }) => {
    await openRenewalTab(page)

    const expiry = addDays(35)
    const newExpiry = addDays(400)

    await page.click('[data-testid="renewal-add"]')
    const drawer = page.locator('.el-drawer:visible')
    await expect(drawer).toBeVisible({ timeout: 10000 })
    await fillDate(drawer, '.renewal-form-expiry', expiry)
    await page.click('[data-testid="renewal-submit"]')
    await expect(drawer).toBeHidden({ timeout: 10000 })

    const row = page.locator('[data-testid="renewal-table"] tr', { hasText: expiry })
    await expect(row).toBeVisible({ timeout: 10000 })
    await row.locator('.renewal-execute').click()

    const dialog = page.locator('.el-dialog:visible')
    await expect(dialog).toBeVisible({ timeout: 10000 })
    await fillDate(dialog, '.renewal-execute-new-expiry', newExpiry)
    await page.click('[data-testid="renewal-execute-submit"]')

    // 二次确认
    const confirmBtn = page.locator('.el-message-box:visible .el-button--primary').last()
    await expect(confirmBtn).toBeVisible({ timeout: 5000 })
    await confirmBtn.click()

    await expect(page.locator('.el-message').last()).toContainText('续约已执行', { timeout: 10000 })
    await expect(page.locator('[data-testid="renewal-table"] tr', { hasText: expiry }))
      .toContainText(newExpiry, { timeout: 10000 })
  })

  test('工作台合同待办卡片展示即将到期义务', async ({ page }) => {
    await openObligationTab(page)

    const title = `E2E待办义务-${Date.now()}`
    await createObligation(page, { title, dueDate: addDays(3) })
    await expect(page.locator('[data-testid="obligation-table"] tr', { hasText: title }))
      .toBeVisible({ timeout: 10000 })

    await page.goto('/dashboard')
    const card = page.locator('[data-testid="contract-todo-card"]')
    await expect(card).toBeVisible({ timeout: 15000 })
    await expect(card).toContainText(title, { timeout: 10000 })
  })
})
