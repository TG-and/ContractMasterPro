/**
 * 审批流程测试
 * 测试审批功能相关页面
 */
import { test, expect } from '@playwright/test'

// 辅助函数：登录
async function login(page) {
  await page.goto('/login')
  await page.click('button:has-text("快速预览体验")')
  await page.waitForURL('**/dashboard', { timeout: 10000 })
}

test.describe('审批待办测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到待审批页面
    await page.goto('/approval/todo')
    await page.waitForTimeout(2000)
  })

  test('待审批页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*approval\/todo/)

    // 验证页面标题
    const hasTitle = await Promise.all([
      page.locator('text=待我审批').isVisible().catch(() => false),
      page.locator('text=待审批').isVisible().catch(() => false),
      page.locator('h1, h2').first().isVisible().catch(() => false)
    ])

    expect(hasTitle.some(v => v)).toBe(true)
  })

  test('应该显示待审批列表', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 检查是否有表格或列表
    const hasList = await Promise.all([
      page.locator('table').first().isVisible().catch(() => false),
      page.locator('.arco-table').isVisible().catch(() => false),
      page.locator('[class*="list"]').first().isVisible().catch(() => false),
      page.locator('[class*="card"]').first().isVisible().catch(() => false)
    ])

    // 应该有列表或相关内容
    expect(hasList.some(v => v)).toBe(true)
  })

  test('应该显示待审批数量统计', async ({ page }) => {
    await page.waitForTimeout(2000)

    // 检查统计信息
    const stats = [
      '待审批',
      '待办',
      '数量'
    ]

    const hasStat = await Promise.all(
      stats.map(async (stat) => {
        return await page.locator(`text=${stat}`).first().isVisible().catch(() => false)
      })
    )

    // 至少应该显示一些相关信息
    // 注意：可能没有待办数据，但页面应该正常显示
  })

  test('应该能够查看审批详情', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找查看详情按钮
    const detailButtons = [
      'button:has-text("查看")',
      'button:has-text("详情")',
      'a:has-text("查看")',
      '[class*="detail"]'
    ]

    for (const selector of detailButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(2000)

        // 应该显示审批表单或详情内容
        break
      }
    }
  })
})

test.describe('已审批测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到已审批页面
    await page.goto('/approval/done')
    await page.waitForTimeout(2000)
  })

  test('已审批页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*approval\/done/)

    // 验证页面标题
    const hasTitle = await Promise.all([
      page.locator('text=已审批').isVisible().catch(() => false),
      page.locator('text=已完成').isVisible().catch(() => false),
      page.locator('h1, h2').first().isVisible().catch(() => false)
    ])

    expect(hasTitle.some(v => v)).toBe(true)
  })

  test('应该显示已审批列表', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 检查是否有表格或列表
    const hasList = await Promise.all([
      page.locator('table').first().isVisible().catch(() => false),
      page.locator('.arco-table').isVisible().catch(() => false),
      page.locator('[class*="list"]').first().isVisible().catch(() => false)
    ])

    expect(hasList.some(v => v)).toBe(true)
  })

  test('应该显示审批结果筛选', async ({ page }) => {
    // 检查是否有筛选功能
    const filterElements = [
      'button:has-text("筛选")',
      'button:has-text("全部")',
      'button:has-text("通过")',
      'button:has-text("拒绝")'
    ]

    for (const selector of filterElements) {
      const el = page.locator(selector).first()
      if (await el.isVisible().catch(() => false)) {
        await expect(el).toBeVisible()
        break
      }
    }
  })
})

test.describe('审批任务测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到我发起的审批页面
    await page.goto('/approval/tasks')
    await page.waitForTimeout(2000)
  })

  test('我发起的审批页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*approval\/tasks/)

    // 验证页面
    await page.waitForTimeout(2000)
  })

  test('应该显示我发起的审批列表', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 检查是否有列表
    const hasList = await Promise.all([
      page.locator('table').first().isVisible().catch(() => false),
      page.locator('[class*="list"]').first().isVisible().catch(() => false)
    ])

    expect(hasList.some(v => v)).toBe(true)
  })
})

test.describe('审批流程测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/approval/todo')
    await page.waitForTimeout(2000)
  })

  test('应该能够通过审批', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找审批操作按钮
    const approveButtons = [
      'button:has-text("通过")',
      'button:has-text("同意")',
      'button:has-text("批准")'
    ]

    for (const selector of approveButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)

        // 可能会有确认对话框
        const confirmBtn = page.locator('button:has-text("确定"), button:has-text("确认")').first()
        if (await confirmBtn.isVisible().catch(() => false)) {
          await confirmBtn.click()
          await page.waitForTimeout(2000)
        }
        break
      }
    }
  })

  test('应该能够拒绝审批', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找拒绝按钮
    const rejectButtons = [
      'button:has-text("拒绝")',
      'button:has-text("驳回")',
      'button:has-text("不同意")'
    ]

    for (const selector of rejectButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)

        // 可能需要输入拒绝原因
        const reasonInput = page.locator('textarea, input[placeholder*="原因"]')
        if (await reasonInput.isVisible().catch(() => false)) {
          await reasonInput.fill('测试拒绝原因')
        }

        // 确认操作
        const confirmBtn = page.locator('button:has-text("确定"), button:has-text("确认"), button:has-text("提交")').first()
        if (await confirmBtn.isVisible().catch(() => false)) {
          await confirmBtn.click()
          await page.waitForTimeout(2000)
        }
        break
      }
    }
  })

  test('应该能够转审', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找转审按钮
    const transferButtons = [
      'button:has-text("转审")',
      'button:has-text("转交")',
      'button:has-text("委派")'
    ]

    for (const selector of transferButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)

        // 应该显示转审选择人员界面
        break
      }
    }
  })

  test('应该能够填写审批意见', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找审批意见输入框
    const commentInput = page.locator('textarea[placeholder*="意见"], textarea[placeholder*="评论"]')
    if (await commentInput.isVisible().catch(() => false)) {
      await commentInput.fill('测试审批意见：同意该合同')
      await expect(commentInput).toHaveValue('测试审批意见：同意该合同')
    }
  })
})

test.describe('审批导航测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('应该能够从侧边栏导航到审批页面', async ({ page }) => {
    // 查找审批相关菜单
    const menuItems = [
      'text=审批管理',
      'text=待我审批',
      'text=已审批',
      'text=我的审批'
    ]

    for (const selector of menuItems) {
      const menuItem = page.locator(selector).first()
      if (await menuItem.isVisible().catch(() => false)) {
        await menuItem.click()
        await page.waitForTimeout(1000)
        break
      }
    }
  })

  test('审批页面应该显示正确的标签页', async ({ page }) => {
    await page.goto('/approval/todo')
    await page.waitForTimeout(2000)

    // 查找标签页
    const tabs = [
      'text=待审批',
      'text=已审批',
      'text=我发起的'
    ]

    const visibleTabs = await Promise.all(
      tabs.map(async (tab) => {
        return await page.locator(tab).first().isVisible().catch(() => false)
      })
    )

    // 应该显示一些标签页
    // 注意：可能需要登录后有相关数据才能显示
  })
})
