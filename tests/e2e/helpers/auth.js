import { expect } from '@playwright/test'

/**
 * 共享 e2e 登录 helper —— 统一走**真实登录**。
 *
 * 历史问题：各 spec 各自点击登录页的「快速预览体验」按钮，而该按钮旧实现是
 * 纯前端假会话（无真实 token），导致所有受保护 /api 返回 401、被踢回登录页。
 * 这里改为填写登录表单，调用后端 /api/auth/login 拿真实 JWT。
 */

export const ADMIN = { username: 'admin', password: 'admin123' }

/**
 * 以指定账号真实登录，成功后停留在 /dashboard。
 * @param {import('@playwright/test').Page} page
 * @param {string} username
 * @param {string} password
 */
export async function login(page, username = ADMIN.username, password = ADMIN.password) {
  await page.goto('/login')
  const usernameInput = page.locator('input[placeholder="请输入用户名"]')
  await expect(usernameInput).toBeVisible({ timeout: 10000 })
  await usernameInput.fill(username)
  await page.fill('input[placeholder="请输入密码"]', password)
  await page.click('button[type="submit"]')
  await page.waitForURL('**/dashboard', { timeout: 15000 })
}

/**
 * 使用内置只读演示账号 demo/demo123 真实登录。
 * @param {import('@playwright/test').Page} page
 */
export async function loginAsDemo(page) {
  await page.goto('/login')
  await page.click('button:has-text("快速预览体验")')
  await page.waitForURL('**/dashboard', { timeout: 15000 })
}
