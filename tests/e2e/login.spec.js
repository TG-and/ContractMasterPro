/**
 * 登录功能测试
 * 测试正确的账号登录和错误密码登录场景
 */
import { test, expect } from '@playwright/test'

test.describe('登录功能测试', () => {
  // 测试前导航到登录页面
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('应该显示登录页面', async ({ page }) => {
    // 检查页面标题
    await expect(page.locator('text=欢迎回来')).toBeVisible()

    // 检查登录表单元素
    await expect(page.locator('input[placeholder="请输入用户名"]')).toBeVisible()
    await expect(page.locator('input[placeholder="请输入密码"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()

    // 检查登录按钮文字
    await expect(page.locator('button[type="submit"]')).toContainText('登 录')
  })

  test('正确账号密码应该登录成功', async ({ page }) => {
    // 输入用户名和密码
    await page.fill('input[placeholder="请输入用户名"]', 'admin')
    await page.fill('input[placeholder="请输入密码"]', 'admin123')

    // 点击登录按钮
    await page.click('button[type="submit"]')

    // 等待登录成功后跳转到首页/仪表盘
    await page.waitForURL('**/dashboard', { timeout: 10000 })

    // 验证跳转到了仪表盘页面
    await expect(page).toHaveURL(/.*dashboard/)
  })

  test('错误密码应该显示错误提示', async ({ page }) => {
    // 输入正确的用户名和错误的密码
    await page.fill('input[placeholder="请输入用户名"]', 'admin')
    await page.fill('input[placeholder="请输入密码"]', 'wrongpassword')

    // 点击登录按钮
    await page.click('button[type="submit"]')

    // 等待错误提示出现
    await page.waitForTimeout(2000)

    // 验证登录按钮仍然可见（表示没有成功登录）
    await expect(page.locator('button[type="submit"]')).toBeVisible()

    // 验证仍然在登录页面
    await expect(page).toHaveURL(/.*login/)
  })

  test('空用户名和密码应该提示输入', async ({ page }) => {
    // 不输入任何内容直接点击登录
    await page.click('button[type="submit"]')

    // 等待页面反应
    await page.waitForTimeout(1000)

    // 验证仍然在登录页面
    await expect(page).toHaveURL(/.*login/)
  })

  test('快速预览体验功能应该能正常登录', async ({ page }) => {
    // 点击快速预览体验按钮（内部走 demo/demo123 真实登录）
    await page.click('button:has-text("快速预览体验")')

    // 等待登录成功
    await page.waitForURL('**/dashboard', { timeout: 10000 })

    // 验证跳转到了仪表盘页面
    await expect(page).toHaveURL(/.*dashboard/)
  })

  test('记住我复选框应该可以勾选', async ({ page }) => {
    // 原生 checkbox 被自定义样式隐藏，可见的是自绘的 .checkbox-box
    await expect(page.locator('.checkbox-box')).toBeVisible()

    // 原生输入框被 display:none 隐藏，点击其外层 label 内的自绘方块即可触发勾选
    await page.locator('.checkbox-box').click()

    // 验证已勾选
    await expect(page.locator('input[type="checkbox"]')).toBeChecked()
  })

  test('语言切换功能应该正常', async ({ page }) => {
    // 点击English按钮切换语言
    await page.click('button:has-text("English")')

    // 验证语言切换成功（按钮变为激活状态）
    const englishBtn = page.locator('button:has-text("English")')
    await expect(englishBtn).toHaveClass(/active/)

    // 切换回中文
    await page.click('button:has-text("中文")')

    // 验证回到中文
    const chineseBtn = page.locator('button:has-text("中文")')
    await expect(chineseBtn).toHaveClass(/active/)
  })
})
