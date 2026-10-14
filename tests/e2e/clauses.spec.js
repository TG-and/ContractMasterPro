/**
 * 条款库（平台底座）e2e：
 * 进入页面 / 列表加载 / 关键字过滤 / 新增（含必填校验）/ 编辑 / 启用停用 / 分类树切换 / 复制新版本。
 *
 * ⚠️ 必须通过 `bash scripts/run-e2e.sh clauses` 运行（独立内存库），
 * 不要对着持久化库跑管理类用例。
 *
 * 约定：
 * - 不使用 waitForLoadState('networkidle')（历史坑：无上限等待导致假失败）。
 * - Element Plus 定位优先用结构/自定义 class（el-select 点 .el-select 包装层）。
 */
import { test, expect } from '@playwright/test'
import { login } from './helpers/auth.js'

const PAGE = '/platform/clauses'

async function openClauses(page) {
  await login(page)
  await page.goto(PAGE)
  await expect(page.locator('[data-testid="clause-page"]')).toBeVisible({ timeout: 10000 })
  await expect(page.locator('[data-testid="clause-table"]')).toBeVisible({ timeout: 10000 })
}

/** 在抽屉里选择某个下拉选项（按文本，取可见下拉中的匹配项） */
async function pickOption(page, text) {
  const option = page.locator('.el-select-dropdown__item:visible', { hasText: text }).first()
  await expect(option).toBeVisible({ timeout: 5000 })
  await option.click()
}

/**
 * 通过 UI 新增一条条款。
 * @param {import('@playwright/test').Page} page
 * @param {{clauseNo:string,title:string,content?:string,categoryName?:string,jurisdiction?:string}} data
 */
async function createClause(page, data) {
  await page.click('[data-testid="clause-add"]')
  const drawer = page.locator('.el-drawer:visible')
  await expect(drawer).toBeVisible({ timeout: 10000 })

  await drawer.locator('.clause-form-no input').fill(data.clauseNo)
  await drawer.locator('.clause-form-title input').fill(data.title)
  await drawer.locator('.clause-form-content textarea').fill(data.content || 'E2E 条款正文')

  if (data.jurisdiction) {
    await drawer.locator('.clause-form-jurisdiction .el-select').click()
    await pickOption(page, data.jurisdiction)
  }
  if (data.categoryName) {
    await drawer.locator('.clause-form-category .el-select').click()
    await pickOption(page, data.categoryName)
  }

  await page.click('[data-testid="clause-submit"]')
  await expect(drawer).toBeHidden({ timeout: 10000 })
}

test.describe('条款库', () => {
  test('进入条款库页面并加载列表与分类树', async ({ page }) => {
    await openClauses(page)

    await expect(page.locator('[data-testid="clause-tree"]')).toBeVisible()
    await expect(page.locator('[data-testid="clause-add"]')).toBeVisible()
    await expect(page.locator('.clause-filter-keyword input')).toBeVisible()
    await expect(page.locator('.clause-filter-locale .el-select')).toBeVisible()
    await expect(page.locator('.clause-filter-jurisdiction .el-select')).toBeVisible()
    await expect(page.locator('.clause-filter-status .el-select')).toBeVisible()
  })

  test('新增条款时展示必填校验提示', async ({ page }) => {
    await openClauses(page)

    await page.click('[data-testid="clause-add"]')
    const drawer = page.locator('.el-drawer:visible')
    await expect(drawer).toBeVisible({ timeout: 10000 })

    await page.click('[data-testid="clause-submit"]')

    await expect(drawer.locator('.el-form-item__error', { hasText: '条款编号不能为空' })).toBeVisible({ timeout: 5000 })
    await expect(drawer.locator('.el-form-item__error', { hasText: '条款标题不能为空' })).toBeVisible({ timeout: 5000 })
    await expect(drawer.locator('.el-form-item__error', { hasText: '条款正文不能为空' })).toBeVisible({ timeout: 5000 })

    await page.click('button:has-text("取消")')
    await expect(drawer).toBeHidden({ timeout: 5000 })
  })

  test('新增条款后出现在列表并展示语言与辖区标签', async ({ page }) => {
    await openClauses(page)

    const suffix = Date.now()
    const clauseNo = `E2E-CL-${suffix}`
    const title = `E2E条款-${suffix}`
    await createClause(page, { clauseNo, title, jurisdiction: 'CN' })

    const row = page.locator('[data-testid="clause-table"] tr', { hasText: clauseNo })
    await expect(row).toBeVisible({ timeout: 10000 })
    await expect(row).toContainText(title)
    await expect(row).toContainText('CN')
    await expect(row).toContainText('zh-CN')
  })

  test('按关键字过滤条款', async ({ page }) => {
    await openClauses(page)

    const suffix = Date.now()
    const targetNo = `E2E-KW-${suffix}`
    const otherNo = `E2E-OTHER-${suffix}`
    await createClause(page, { clauseNo: targetNo, title: `关键字命中-${suffix}` })
    await createClause(page, { clauseNo: otherNo, title: `关键字干扰-${suffix}` })

    await page.locator('.clause-filter-keyword input').fill(targetNo)
    await page.click('[data-testid="clause-search"]')

    const table = page.locator('[data-testid="clause-table"]')
    await expect(table.locator('tr', { hasText: targetNo })).toBeVisible({ timeout: 10000 })
    await expect(table.locator('tr', { hasText: otherNo })).toHaveCount(0)
  })

  test('编辑条款标题', async ({ page }) => {
    await openClauses(page)

    const suffix = Date.now()
    const clauseNo = `E2E-EDIT-${suffix}`
    await createClause(page, { clauseNo, title: `原标题-${suffix}` })

    const row = page.locator('[data-testid="clause-table"] tr', { hasText: clauseNo })
    await expect(row).toBeVisible({ timeout: 10000 })
    await row.locator('.clause-edit').click()

    const drawer = page.locator('.el-drawer:visible')
    await expect(drawer).toBeVisible({ timeout: 10000 })
    await drawer.locator('.clause-form-title input').fill(`新标题-${suffix}`)
    await page.click('[data-testid="clause-submit"]')
    await expect(drawer).toBeHidden({ timeout: 10000 })

    await expect(page.locator('[data-testid="clause-table"] tr', { hasText: clauseNo })).toContainText(`新标题-${suffix}`)
  })

  test('启用/停用条款并持久化', async ({ page }) => {
    await openClauses(page)

    const suffix = Date.now()
    const clauseNo = `E2E-STATUS-${suffix}`
    await createClause(page, { clauseNo, title: `状态-${suffix}` })

    const row = page.locator('[data-testid="clause-table"] tr', { hasText: clauseNo })
    await expect(row).toBeVisible({ timeout: 10000 })
    const statusSwitch = row.locator('.el-switch')
    await expect(statusSwitch).toHaveClass(/is-checked/)

    await statusSwitch.click()
    await expect(page.locator('.el-message').last()).toContainText('状态已更新', { timeout: 5000 })
    await expect(statusSwitch).not.toHaveClass(/is-checked/)

    // 刷新后仍为停用（说明后端已持久化）
    await page.reload()
    await expect(page.locator('[data-testid="clause-table"]')).toBeVisible({ timeout: 10000 })
    await page.locator('.clause-filter-keyword input').fill(clauseNo)
    await page.click('[data-testid="clause-search"]')

    const reloadedRow = page.locator('[data-testid="clause-table"] tr', { hasText: clauseNo })
    await expect(reloadedRow).toBeVisible({ timeout: 10000 })
    await expect(reloadedRow.locator('.el-switch')).not.toHaveClass(/is-checked/)
  })

  test('复制条款为新版本', async ({ page }) => {
    await openClauses(page)

    const suffix = Date.now()
    const clauseNo = `E2E-COPY-${suffix}`
    await createClause(page, { clauseNo, title: `复制源-${suffix}` })

    const row = page.locator('[data-testid="clause-table"] tr', { hasText: clauseNo })
    await expect(row).toBeVisible({ timeout: 10000 })
    await row.locator('.clause-copy').click()
    await expect(page.locator('.el-message').last()).toContainText('已复制为新版本', { timeout: 5000 })

    const copiedRow = page.locator('[data-testid="clause-table"] tr', { hasText: `${clauseNo}-v2` })
    await expect(copiedRow).toBeVisible({ timeout: 10000 })
    await expect(copiedRow).toContainText('v2')
  })

  test('分类树切换过滤条款', async ({ page }) => {
    await openClauses(page)

    const suffix = Date.now()
    const categoryName = `E2E分类-${suffix}`

    // 1) 新建分类
    await page.click('[data-testid="clause-category-add"]')
    const categoryDialog = page.locator('.el-dialog:visible')
    await expect(categoryDialog).toBeVisible({ timeout: 10000 })
    await categoryDialog.locator('.clause-category-name-item input').fill(categoryName)
    await page.click('[data-testid="clause-category-submit"]')
    await expect(categoryDialog).toBeHidden({ timeout: 10000 })
    await expect(page.locator('.clause-tree-node', { hasText: categoryName })).toBeVisible({ timeout: 10000 })

    // 2) 新建一条归属该分类的条款，以及一条不归属的条款
    const inNo = `E2E-CATIN-${suffix}`
    const outNo = `E2E-CATOUT-${suffix}`
    await createClause(page, { clauseNo: inNo, title: `分类内-${suffix}`, categoryName })
    await createClause(page, { clauseNo: outNo, title: `分类外-${suffix}` })

    // 3) 点击分类节点，只应展示分类内条款
    await page.locator('.clause-tree-node', { hasText: categoryName }).locator('.clause-tree-node__label').click()

    const table = page.locator('[data-testid="clause-table"]')
    await expect(table.locator('tr', { hasText: inNo })).toBeVisible({ timeout: 10000 })
    await expect(table.locator('tr', { hasText: outNo })).toHaveCount(0)
  })
})
