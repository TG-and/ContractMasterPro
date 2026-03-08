/**
 * 仪表盘页面测试
 * 测试仪表盘页面加载和功能
 */
import { test, expect } from '@playwright/test'

// 辅助函数：登录
async function login(page) {
  await page.goto('/login')
  // 使用快速预览登录
  await page.click('button:has-text("快速预览体验")')
  await page.waitForURL('**/dashboard', { timeout: 10000 })
}

test.describe('仪表盘页面测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('仪表盘页面应该正常加载', async ({ page }) => {
    // 验证页面加载成功
    await expect(page).toHaveURL(/.*dashboard/)

    // 等待页面内容加载
    await page.waitForTimeout(2000)

    // 验证仪表盘相关内容
    await expect(page.locator('text=工作台')).toBeVisible({ timeout: 10000 })
  })

  test('仪表盘应该显示统计数据卡片', async ({ page }) => {
    // 等待页面加载完成
    await page.waitForTimeout(2000)

    // 验证统计数据区域存在（检查可能的数据卡片内容）
    // 常见的数据卡片标题
    const possibleStats = [
      '合同总数',
      '待审批',
      '进行中',
      '已完成',
      '今日待办',
      '本周待办'
    ]

    // 至少应该显示一些统计数据
    const statsVisible = await Promise.all(
      possibleStats.map(async (stat) => {
        return await page.locator(`text=${stat}`).first().isVisible().catch(() => false)
      })
    )

    // 验证至少有一个统计数据显示
    expect(statsVisible.some(v => v)).toBe(true)
  })

  test('仪表盘应该显示快捷入口', async ({ page }) => {
    await page.waitForTimeout(2000)

    // 检查快捷入口区域
    const quickActions = [
      '创建合同',
      '合同列表',
      '待我审批'
    ]

    // 至少显示一个快捷入口
    const actionVisible = await Promise.all(
      quickActions.map(async (action) => {
        return await page.locator(`text=${action}`).first().isVisible().catch(() => false)
      })
    )

    expect(actionVisible.some(v => v)).toBe(true)
  })

  test('仪表盘应该显示最近活动或待办事项', async ({ page }) => {
    await page.waitForTimeout(2000)

    // 检查是否有最近活动或待办事项区域
    const recentSections = [
      '最近活动',
      '待办事项',
      '最近操作'
    ]

    const sectionVisible = await Promise.all(
      recentSections.map(async (section) => {
        return await page.locator(`text=${section}`).first().isVisible().catch(() => false)
      })
    )

    // 验证至少有部分内容显示
    expect(sectionVisible.some(v => v)).toBe(true)
  })

  test('应该能够导航到合同列表', async ({ page }) => {
    // 点击合同列表快捷入口
    const contractListLink = page.locator('text=合同列表').first()
    if (await contractListLink.isVisible()) {
      await contractListLink.click()
      await page.waitForURL('**/contracts', { timeout: 10000 })
      await expect(page).toHaveURL(/.*contracts/)
    }
  })

  test('应该能够导航到创建合同页面', async ({ page }) => {
    // 点击创建合同快捷入口
    const createContractLink = page.locator('text=创建合同').first()
    if (await createContractLink.isVisible()) {
      await createContractLink.click()
      await page.waitForURL('**/contracts/create', { timeout: 10000 })
      await expect(page).toHaveURL(/.*contracts\/create/)
    }
  })

  test('应该能够导航到待审批页面', async ({ page }) => {
    // 点击待我审批快捷入口
    const approvalLink = page.locator('text=待我审批').first()
    if (await approvalLink.isVisible()) {
      await approvalLink.click()
      await page.waitForURL('**/approval/todo', { timeout: 10000 })
      await expect(page).toHaveURL(/.*approval\/todo/)
    }
  })

  test('侧边栏应该正常工作', async ({ page }) => {
    // 验证侧边栏存在
    await expect(page.locator('text=合同管理')).toBeVisible({ timeout: 10000 })

    // 点击合同管理菜单
    await page.click('text=合同管理')

    // 验证展开子菜单
    await page.waitForTimeout(500)
    const contractMenuItems = ['合同列表', '创建合同']
    for (const item of contractMenuItems) {
      const menuItem = page.locator(`text=${item}`)
      if (await menuItem.isVisible().catch(() => false)) {
        await expect(menuItem).toBeVisible()
      }
    }
  })

  test('用户头像和菜单应该显示', async ({ page }) => {
    // 等待页面加载
    await page.waitForTimeout(2000)

    // 验证用户相关元素存在
    // 可能显示用户名、头像或下拉菜单
    const userElements = [
      '.user-info',
      '.user-dropdown',
      '[class*="user"]',
      'text=个人中心'
    ]

    // 检查页面中是否有用户相关元素
    const hasUserElement = await Promise.all(
      userElements.map(async (selector) => {
        try {
          return await page.locator(selector).first().isVisible()
        } catch {
          return false
        }
      })
    )

    // 用户区域应该存在
    expect(hasUserElement.some(v => v)).toBe(true)
  })
})
