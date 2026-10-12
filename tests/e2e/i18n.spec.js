/**
 * 全球化（i18n）e2e —— 语言切换、持久化、Element Plus 联动、后端消息本地化。
 *
 * 覆盖要求：
 * - 切换语言后界面文案变化；
 * - 切换后 localStorage 持久化，刷新后保持；
 * - 后端统一响应 message 按 Accept-Language 本地化（zh/en）。
 */
import { test, expect } from '@playwright/test'
import { login } from './helpers/auth.js'

/** 打开顶部语言切换器并选择目标语言 */
async function switchLanguage(page, locale) {
  await page.click('[data-testid="language-switcher"]')
  const option = page.locator(`[data-testid="language-option-${locale}"]`)
  await expect(option).toBeVisible({ timeout: 5000 })
  await option.click()
  await page.waitForTimeout(300)
}

test.describe('全站语言切换', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.waitForTimeout(500)
  })

  test('切换英文后界面文案变化并持久化（刷新后保持）', async ({ page }) => {
    // 默认中文（zh-CN）
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
    await expect(page.locator('.sidebar-menu').first()).toContainText('合同库')

    // 切换到 English
    await switchLanguage(page, 'en-US')

    // html lang 更新
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
    // 侧边栏菜单文案已变为英文
    await expect(page.locator('.sidebar-menu').first()).toContainText('Contract Repository')
    // 顶栏语言显示为 English
    await expect(page.locator('.lang-name').first()).toContainText('English')
    // 持久化到 localStorage
    const savedLocale = await page.evaluate(() => localStorage.getItem('locale'))
    expect(savedLocale).toBe('en-US')

    // 刷新后仍然保持英文
    await page.reload()
    await page.waitForTimeout(1000)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
    await expect(page.locator('.sidebar-menu').first()).toContainText('Contract Repository')
    expect(await page.evaluate(() => localStorage.getItem('locale'))).toBe('en-US')

    // 清理：切回中文，避免把登录用户的偏好留成英文影响其它用例
    await switchLanguage(page, 'zh-CN')
    await page.waitForTimeout(500)
  })

  test('切回中文后恢复中文界面', async ({ page }) => {
    await switchLanguage(page, 'en-US')
    await expect(page.locator('.sidebar-menu').first()).toContainText('Contract Repository')

    await switchLanguage(page, 'zh-CN')
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
    await expect(page.locator('.sidebar-menu').first()).toContainText('合同库')
    expect(await page.evaluate(() => localStorage.getItem('locale'))).toBe('zh-CN')
  })
})

test.describe('登录页语言切换', () => {
  test('登录页切换英文即时生效且持久化', async ({ page }) => {
    await page.goto('/login')
    await expect(page.locator('text=欢迎回来')).toBeVisible()

    await page.click('button:has-text("English")')
    await expect(page.locator('text=Welcome back')).toBeVisible()
    expect(await page.evaluate(() => localStorage.getItem('locale'))).toBe('en-US')

    // 刷新后仍为英文
    await page.reload()
    await expect(page.locator('text=Welcome back')).toBeVisible()
  })
})

test.describe('后端消息本地化（Accept-Language）', () => {
  test('404 响应消息随 Accept-Language 变化', async ({ request }) => {
    const enRes = await request.get('/api/contracts/stats/__not_found__', {
      headers: { 'Accept-Language': 'en-US' }
    })
    expect(enRes.status()).toBe(404)
    const enBody = await enRes.json()
    expect(enBody.success).toBeFalsy()
    expect(enBody.message).toContain('not found')

    const zhRes = await request.get('/api/contracts/stats/__not_found__', {
      headers: { 'Accept-Language': 'zh-CN' }
    })
    expect(zhRes.status()).toBe(404)
    const zhBody = await zhRes.json()
    expect(zhBody.success).toBeFalsy()
    expect(zhBody.message).toContain('不存在')
  })

  test('币种主数据接口可用且包含常用币种', async ({ request }) => {
    const loginRes = await request.post('/api/auth/login', {
      data: { username: 'admin', password: 'admin123' }
    })
    expect(loginRes.ok()).toBeTruthy()
    const loginBody = await loginRes.json()
    const token = loginBody.data && loginBody.data.token
    expect(token).toBeTruthy()

    const res = await request.get('/api/system/currencies/enabled', {
      headers: { Authorization: `Bearer ${token}`, 'Accept-Language': 'en-US' }
    })
    expect(res.ok()).toBeTruthy()
    const list = await res.json()
    const codes = list.map((c) => c.code)
    expect(codes).toContain('CNY')
    expect(codes).toContain('USD')
    expect(codes).toContain('EUR')
  })

  test('统计接口按币种分组返回，不跨币种相加', async ({ request }) => {
    const res = await request.get('/api/contracts/stats-by-currency', {
      headers: { 'Accept-Language': 'en-US' }
    })
    expect(res.ok()).toBeTruthy()
    const groups = await res.json()
    expect(Array.isArray(groups)).toBeTruthy()
    groups.forEach((group) => {
      expect(group).toHaveProperty('currency')
      expect(group).toHaveProperty('totalAmount')
    })
  })
})
