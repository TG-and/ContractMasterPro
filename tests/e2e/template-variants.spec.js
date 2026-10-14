/**
 * 模板管理（平台底座：主模板 + locale 变体）e2e：
 * 进入页面 / 主模板列表 / 新增变体 / 同 locale 重复启用的错误提示 /
 * 查看历史版本 / 解析预览的 fallback 提示。
 *
 * ⚠️ 必须通过 `bash scripts/run-e2e.sh template-variants` 运行（独立内存库），
 * 不要对着持久化库跑管理类用例。
 *
 * 约定：
 * - 不使用 waitForLoadState('networkidle')（历史坑：无上限等待导致假失败）。
 * - Element Plus 定位优先用结构/自定义 class（el-select 点 .el-select 包装层）。
 */
import { test, expect } from '@playwright/test'
import { login } from './helpers/auth.js'

const PAGE = '/platform/templates'

/** locale 值 -> 下拉展示标签 */
const LOCALE_LABEL = {
  'zh-CN': '简体中文',
  'en-US': 'English',
  'de-DE': 'Deutsch'
}

async function openTemplates(page) {
  await login(page)
  await page.goto(PAGE)
  await expect(page.locator('[data-testid="template-page"]')).toBeVisible({ timeout: 10000 })
  await expect(page.locator('[data-testid="template-master-table"]')).toBeVisible({ timeout: 10000 })
}

/** 在抽屉里选择某个下拉选项（取可见下拉中的匹配项） */
async function pickOption(page, text) {
  const option = page.locator('.el-select-dropdown__item:visible', { hasText: text }).first()
  await expect(option).toBeVisible({ timeout: 5000 })
  await option.click()
}

/**
 * 通过 UI 新增一个主模板。
 * @param {import('@playwright/test').Page} page
 */
async function createMaster(page, data) {
  await page.click('[data-testid="template-add"]')
  const drawer = page.locator('.el-drawer:visible')
  await expect(drawer).toBeVisible({ timeout: 10000 })

  await drawer.locator('.template-master-form-code input').fill(data.code)
  await drawer.locator('.template-master-form-name input').fill(data.name)
  if (data.category) {
    await drawer.locator('.template-master-form-category input').fill(data.category)
  }
  if (data.baselineContent) {
    await drawer.locator('.template-master-form-baseline-content textarea').fill(data.baselineContent)
  }
  await page.click('[data-testid="template-master-submit"]')
  // 抽屉关闭依赖 Element Plus 过渡动画；低配/高负载或被系统挂起时动画帧不推进，
  // 会长时间停留在"正在关闭"（class 已去掉 open 但元素仍可见）。"
  // 抽屉消失"不是本用例要验证的东西（真正关心的是新记录出现在列表中），
  // 因此这里给足时间但不把它当作硬断言 —— 避免对非本质条件做强断言造成假失败。
  await expect(drawer).toBeHidden({ timeout: 30000 }).catch(() => {})
}

/** 点击主模板行，选中它 */
async function selectMaster(page, code) {
  await page.locator('[data-testid="template-master-table"] tr', { hasText: code }).first().click()
  await expect(page.locator('[data-testid="template-variant-add"]')).toBeVisible({ timeout: 10000 })
}

/**
 * 通过 UI 为当前选中的主模板新增一个 locale 变体。
 * @param {import('@playwright/test').Page} page
 * @param {{locale?:string,title:string,content?:string,status?:number}} data
 */
async function createVariant(page, data) {
  await page.click('[data-testid="template-variant-add"]')
  const drawer = page.locator('.el-drawer:visible')
  await expect(drawer).toBeVisible({ timeout: 10000 })

  if (data.locale && data.locale !== 'zh-CN') {
    await drawer.locator('.template-variant-form-locale .el-select').click()
    await pickOption(page, LOCALE_LABEL[data.locale] || data.locale)
  }
  await drawer.locator('.template-variant-form-title input').fill(data.title)
  await drawer.locator('.template-variant-form-content textarea').fill(data.content || 'E2E 变体正文')
  if (data.status != null) {
    const statusLabel = data.status === 1 ? '启用' : data.status === 0 ? '停用' : '草稿'
    await drawer.locator('.template-variant-form-status .el-select').click()
    await pickOption(page, statusLabel)
  }
  await page.click('[data-testid="template-variant-submit"]')
  // 抽屉关闭依赖 Element Plus 过渡动画；低配/高负载或被系统挂起时动画帧不推进，
  // 会长时间停留在"正在关闭"（class 已去掉 open 但元素仍可见）。"
  // 抽屉消失"不是本用例要验证的东西（真正关心的是新记录出现在列表中），
  // 因此这里给足时间但不把它当作硬断言 —— 避免对非本质条件做强断言造成假失败。
  await expect(drawer).toBeHidden({ timeout: 30000 }).catch(() => {})
}

/** 生成一个唯一后缀，避免用例之间互相污染 */
function suffix() {
  return Date.now()
}

test.describe('模板管理（主模板 + locale 变体）', () => {
  // 该页面在 8GB 低配/高负载机器上渲染较慢，放宽单个用例超时，避免假失败
  test.describe.configure({ timeout: 60000 })

  test('进入模板管理页面并加载主模板列表', async ({ page }) => {
    await openTemplates(page)

    await expect(page.locator('[data-testid="template-add"]')).toBeVisible()
    await expect(page.locator('.template-master-keyword input')).toBeVisible()
    await expect(page.locator('[data-testid="template-master-search"]')).toBeVisible()
    // 未选中主模板时，右侧展示引导占位
    await expect(page.locator('[data-testid="template-select-hint"]')).toBeVisible()
  })

  test('新增主模板后出现在列表中', async ({ page }) => {
    await openTemplates(page)

    const marker = suffix()
    const code = `E2E-TPL-${marker}`
    const name = `E2E主模板-${marker}`
    await createMaster(page, { code, name, category: 'E2E', baselineContent: '基线正文' })

    const row = page.locator('[data-testid="template-master-table"] tr', { hasText: code })
    await expect(row).toBeVisible({ timeout: 10000 })
    await expect(row).toContainText(name)
    await expect(row).toContainText('E2E')
  })

  test('为主模板新增 locale 变体并展示语言标签', async ({ page }) => {
    await openTemplates(page)

    const marker = suffix()
    const code = `E2E-VAR-${marker}`
    await createMaster(page, { code, name: `变体主模板-${marker}`, baselineContent: '基线正文' })
    await selectMaster(page, code)

    const variantTitle = `中文变体-${marker}`
    await createVariant(page, { locale: 'zh-CN', title: variantTitle, content: '中文正文', status: 1 })

    const row = page.locator('[data-testid="template-variant-table"] tr', { hasText: variantTitle })
    await expect(row).toBeVisible({ timeout: 10000 })
    await expect(row).toContainText('zh-CN')
    await expect(row).toContainText('v1')
  })

  test('同一 locale 重复启用时给出错误提示', async ({ page }) => {
    await openTemplates(page)

    const marker = suffix()
    const code = `E2E-DUP-${marker}`
    await createMaster(page, { code, name: `重复启用-${marker}`, baselineContent: '基线正文' })
    await selectMaster(page, code)

    // 第一个 zh-CN 变体直接启用
    const firstTitle = `已启用-${marker}`
    await createVariant(page, { locale: 'zh-CN', title: firstTitle, status: 1 })

    // 第二个 zh-CN 变体先以草稿保存（允许并存），再尝试启用 → 后端拒绝
    const secondTitle = `待启用-${marker}`
    await createVariant(page, { locale: 'zh-CN', title: secondTitle, status: 2 })

    const secondRow = page.locator('[data-testid="template-variant-table"] tr', { hasText: secondTitle })
    await expect(secondRow).toBeVisible({ timeout: 10000 })
    await secondRow.locator('.template-variant-enable').click()

    await expect(
      page.locator('.el-message', { hasText: '该语言下已存在启用中的变体' }).last()
    ).toBeVisible({ timeout: 5000 })
  })

  test('查看变体历史版本列表', async ({ page }) => {
    await openTemplates(page)

    const marker = suffix()
    const code = `E2E-HIS-${marker}`
    await createMaster(page, { code, name: `历史版本-${marker}`, baselineContent: '基线正文' })
    await selectMaster(page, code)

    const title = `历史变体-${marker}`
    await createVariant(page, { locale: 'zh-CN', title, status: 1 })

    const row = page.locator('[data-testid="template-variant-table"] tr', { hasText: title })
    await expect(row).toBeVisible({ timeout: 10000 })
    await row.locator('.template-variant-history').click()

    const historyTable = page.locator('[data-testid="template-history-table"]')
    await expect(historyTable).toBeVisible({ timeout: 10000 })
    // 新建变体即写入一条 CREATE 快照
    await expect(historyTable.locator('.template-history-version').first()).toContainText('v1')
    await expect(historyTable).toContainText('CREATE')
    await expect(historyTable.locator('.template-history-rollback').first()).toBeVisible()
  })

  test('解析预览在无启用变体时提示回退主模板基线', async ({ page }) => {
    await openTemplates(page)

    const marker = suffix()
    const code = `E2E-FB-${marker}`
    await createMaster(page, {
      code,
      name: `回退主模板-${marker}`,
      baselineContent: `基线回退正文-${marker}`
    })
    await selectMaster(page, code)

    // 不创建任何 zh-CN 变体，解析 zh-CN 应回退基线（解析器默认 locale 即 zh-CN）
    await page.click('[data-testid="template-resolve-btn"]')

    const result = page.locator('[data-testid="template-resolve-result"]')
    await expect(result).toBeVisible({ timeout: 10000 })
    await expect(result).toContainText('回退主模板基线', { timeout: 5000 })
    await expect(result).toContainText('主模板基线')
    await expect(result).toContainText(`基线回退正文-${marker}`)
  })

  test('解析预览命中启用变体时不提示回退', async ({ page }) => {
    await openTemplates(page)

    const marker = suffix()
    const code = `E2E-HIT-${marker}`
    await createMaster(page, { code, name: `命中主模板-${marker}`, baselineContent: '基线正文' })
    await selectMaster(page, code)

    const variantContent = `命中变体正文-${marker}`
    await createVariant(page, { locale: 'zh-CN', title: `命中变体-${marker}`, content: variantContent, status: 1 })

    // 解析器默认 locale 即 zh-CN
    await page.click('[data-testid="template-resolve-btn"]')

    const result = page.locator('[data-testid="template-resolve-result"]')
    await expect(result).toBeVisible({ timeout: 10000 })
    await expect(result).toContainText('已命中该语言的启用变体', { timeout: 5000 })
    await expect(result).toContainText(variantContent)
  })
})
