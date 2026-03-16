/**
 * 基础E2E测试
 * 注意: 这些测试需要启动开发服务器才能运行
 * 运行命令: playwright test
 */
import { test, expect } from '@playwright/test'

test.describe('登录页面', () => {
  test.beforeEach(async ({ page }) => {
    // 导航到登录页面
    await page.goto('http://localhost:3005/#/login')
  })

  test('应该显示登录表单', async ({ page }) => {
    // 检查页面标题或关键元素
    await expect(page.locator('input[placeholder="请输入用户名"]')).toBeVisible()
    await expect(page.locator('input[placeholder="请输入密码"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('应该能够输入用户名和密码', async ({ page }) => {
    await page.fill('input[placeholder="请输入用户名"]', 'admin')
    await page.fill('input[placeholder="请输入密码"]', 'admin123')

    const usernameInput = await page.locator('input[placeholder="请输入用户名"]').inputValue()
    const passwordInput = await page.locator('input[placeholder="请输入密码"]').inputValue()

    expect(usernameInput).toBe('admin')
    expect(passwordInput).toBe('admin123')
  })

  test('点击登录按钮应该进行登录', async ({ page }) => {
    await page.fill('input[placeholder="请输入用户名"]', 'admin')
    await page.fill('input[placeholder="请输入密码"]', 'admin123')
    await page.click('button[type="submit"]')

    // 登录成功后应该跳转到首页
    await page.waitForURL('**/dashboard', { timeout: 10000 })
    await expect(page).toHaveURL(/.*dashboard/)
  })

  test('错误凭证应该显示错误提示', async ({ page }) => {
    await page.fill('input[placeholder="请输入用户名"]', 'invalid')
    await page.fill('input[placeholder="请输入密码"]', 'wrong')
    await page.click('button[type="submit"]')

    // 应该看到错误提示
    await expect(page.locator('text=用户名或密码错误')).toBeVisible({ timeout: 3000 })
  })
})

test.describe('首页', () => {
  test('登录后应该显示首页', async ({ page }) => {
    // 先登录
    await page.goto('http://localhost:3005/#/login')
    await page.fill('input[placeholder="请输入用户名"]', 'admin')
    await page.fill('input[placeholder="请输入密码"]', 'admin123')
    await page.click('button[type="submit"]')

    // 等待跳转到首页
    await page.waitForURL('**/dashboard', { timeout: 10000 })

    // 检查首页元素 - 仪表盘改为工作台
    await expect(page.locator('text=早上好')).toBeVisible({ timeout: 3000 })
  })
})

test.describe('合同列表', () => {
  test('应该显示合同列表页面', async ({ page }) => {
    // 先登录
    await page.goto('http://localhost:3005/#/login')
    await page.fill('input[placeholder="请输入用户名"]', 'admin')
    await page.fill('input[placeholder="请输入密码"]', 'admin123')
    await page.click('button[type="submit"]')
    await page.waitForURL('**/dashboard', { timeout: 10000 })

    // 导航到合同列表 - 使用侧边栏点击
    await page.click('text=合同库')
    await page.waitForTimeout(1000)

    // 检查页面元素
    await expect(page.locator('text=合同列表')).toBeVisible({ timeout: 3000 })
  })
})
