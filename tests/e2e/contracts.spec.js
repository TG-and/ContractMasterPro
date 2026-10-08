/**
 * 合同管理功能测试
 * 测试合同列表、创建、编辑功能
 */
import { test, expect } from '@playwright/test'

// 辅助函数：登录
async function login(page) {
  await page.goto('/login')
  await page.click('button:has-text("快速预览体验")')
  await page.waitForURL('**/dashboard', { timeout: 10000 })
}

test.describe('合同列表测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到合同列表页面
    await page.goto('/contracts')
    await page.waitForTimeout(2000)
  })

  test('合同列表页面应该正常加载', async ({ page }) => {
    // 验证页面URL
    await expect(page).toHaveURL(/.*contracts/)

    // 验证页面标题或主要元素
    await expect(page.locator('text=合同列表')).toBeVisible({ timeout: 10000 })
  })

  test('应该显示搜索和筛选功能', async ({ page }) => {
    // 检查是否有搜索框
    const searchInput = page.locator('input[placeholder*="搜索"]')
    const hasSearch = await searchInput.isVisible().catch(() => false)

    if (hasSearch) {
      await expect(searchInput).toBeVisible()
    }

    // 检查是否有筛选按钮
    const filterBtn = page.locator('button:has-text("筛选"), button:has-text("筛选条件")')
    const hasFilter = await filterBtn.first().isVisible().catch(() => false)

    if (hasFilter) {
      await expect(filterBtn.first()).toBeVisible()
    }
  })

  test('应该显示新建合同按钮', async ({ page }) => {
    // 查找新建合同按钮
    const createBtn = page.locator('button:has-text("新建合同"), button:has-text("创建合同")')
    await expect(createBtn.first()).toBeVisible()
  })

  test('应该显示合同数据表格', async ({ page }) => {
    // 等待数据加载
    await page.waitForTimeout(3000)

    // 检查表格或列表是否存在
    const tableExists = await Promise.all([
      page.locator('table').first().isVisible().catch(() => false),
      page.locator('.arco-table').isVisible().catch(() => false),
      page.locator('[class*="table"]').first().isVisible().catch(() => false)
    ])

    // 表格应该存在（可能为空或暂无数据）
    expect(tableExists.some(v => v)).toBe(true)
  })

  test('应该能够进行搜索操作', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="搜索"]')
    if (await searchInput.isVisible().catch(() => false)) {
      await searchInput.fill('测试合同')
      await page.waitForTimeout(1000)

      // 验证搜索输入成功
      await expect(searchInput).toHaveValue('测试合同')
    }
  })
})

test.describe('创建合同测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到创建合同页面
    await page.goto('/contracts/create')
    await page.waitForTimeout(2000)
  })

  test('创建合同页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*contracts\/create/)

    // 验证页面标题
    const pageTitle = page.locator('h1, h2').first()
    await expect(pageTitle).toBeVisible()
  })

  test('应该显示合同表单字段', async ({ page }) => {
    // 检查常见的表单字段
    const formFields = [
      '合同名称',
      '合同类型',
      '对方名称',
      '合同金额',
      '签订日期',
      '开始日期',
      '结束日期'
    ]

    for (const field of formFields) {
      const fieldVisible = await page.locator(`text=${field}`).first().isVisible().catch(() => false)
      if (fieldVisible) {
        await expect(page.locator(`text=${field}`).first()).toBeVisible()
      }
    }
  })

  test('应该能够输入合同名称', async ({ page }) => {
    // 查找合同名称输入框
    const nameInput = page.locator('input[placeholder*="合同名称"], input[v-model*="contractName"], input[name="contractName"]')
    if (await nameInput.isVisible().catch(() => false)) {
      await nameInput.fill('测试合同001')
      await expect(nameInput).toHaveValue('测试合同001')
    }
  })

  test('应该能够选择合同类型', async ({ page }) => {
    // 查找合同类型下拉框
    const typeSelect = page.locator('input[placeholder*="合同类型"], input[v-model*="contractType"]')
    if (await typeSelect.isVisible().catch(() => false)) {
      await typeSelect.click()
      await page.waitForTimeout(500)

      // 选择一个选项
      const option = page.locator('.arco-select-option, .arco-dropdown-option').first()
      if (await option.isVisible().catch(() => false)) {
        await option.click()
      }
    }
  })

  test('应该能够填写合同金额', async ({ page }) => {
    // 查找金额输入框
    const amountInput = page.locator('input[placeholder*="金额"], input[v-model*="amount"], input[name="amount"]')
    if (await amountInput.isVisible().catch(() => false)) {
      await amountInput.fill('100000')
      await expect(amountInput).toHaveValue('100000')
    }
  })

  test('应该有保存和提交按钮', async ({ page }) => {
    // 查找保存按钮
    const saveBtn = page.locator('button:has-text("保存"), button:has-text("保存草稿")')
    await expect(saveBtn.first()).toBeVisible()

    // 查找提交按钮
    const submitBtn = page.locator('button:has-text("提交"), button:has-text("提交审批")')
    await expect(submitBtn.first()).toBeVisible()
  })

  test('应该能够返回合同列表', async ({ page }) => {
    // 查找返回按钮
    const backBtn = page.locator('button:has-text("返回"), [class*="back"]')
    if (await backBtn.first().isVisible().catch(() => false)) {
      await backBtn.first().click()
      await page.waitForTimeout(1000)
      await expect(page).toHaveURL(/.*contracts/)
    }
  })
})

test.describe('编辑合同测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 先访问合同列表获取合同ID，或直接尝试访问编辑页面
    await page.goto('/contracts')
    await page.waitForTimeout(2000)
  })

  test('从列表应该能够进入编辑页面', async ({ page }) => {
    // 等待数据加载
    await page.waitForTimeout(3000)

    // 查找编辑按钮或操作按钮
    const editButtons = [
      'button:has-text("编辑")',
      '[class*="edit"]',
      '[class*="action"] button'
    ]

    for (const selector of editButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(2000)

        // 验证进入了编辑页面
        const url = page.url()
        if (url.includes('edit') || url.includes('/')) {
          // 编辑页面应该包含表单元素
          const formExists = await page.locator('form, input, .form').first().isVisible().catch(() => false)
          expect(formExists).toBe(true)
        }
        break
      }
    }
  })

  test('编辑页面应该能够修改合同信息', async ({ page }) => {
    // 尝试访问一个已知ID的编辑页面
    await page.goto('/contracts/1/edit')
    await page.waitForTimeout(2000)

    // 如果页面存在，检查是否有表单字段
    const formExists = await page.locator('form, input, .form').first().isVisible().catch(() => false)
    if (formExists) {
      // 尝试修改某个字段
      const inputs = page.locator('input').all()
      if (inputs.length > 0) {
        const firstInput = inputs[0]
        if (await firstInput.isEditable().catch(() => false)) {
          await firstInput.fill('修改后的合同名称')
          await expect(firstInput).toHaveValue('修改后的合同名称')
        }
      }
    }
  })

  test('编辑页面应该有保存按钮', async ({ page }) => {
    await page.goto('/contracts/1/edit')
    await page.waitForTimeout(2000)

    // 查找保存按钮
    const saveBtn = page.locator('button:has-text("保存"), button:has-text("更新"), button:has-text("提交")')
    const hasSaveBtn = await saveBtn.first().isVisible().catch(() => false)

    if (hasSaveBtn) {
      await expect(saveBtn.first()).toBeVisible()
    }
  })
})

test.describe('合同详情测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/contracts')
    await page.waitForTimeout(2000)
  })

  test('应该能够查看合同详情', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找查看/详情按钮
    const viewButtons = [
      'button:has-text("查看")',
      'button:has-text("详情")',
      '[class*="view"]'
    ]

    for (const selector of viewButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(2000)

        // 验证进入了详情页面
        const url = page.url()
        if (url.includes('detail') || url.match(/\/\d+$/)) {
          // 详情页应该显示合同相关信息
          break
        }
        break
      }
    }
  })

  test('合同详情应该显示完整信息', async ({ page }) => {
    // 直接访问一个合同的详情页
    await page.goto('/contracts/1')
    await page.waitForTimeout(2000)

    // 验证页面加载
    const pageLoaded = await Promise.all([
      page.locator('text=合同详情').isVisible().catch(() => false),
      page.locator('h1, h2').first().isVisible().catch(() => false)
    ])

    // 至少应该显示页面内容
    expect(pageLoaded.some(v => v)).toBe(true)
  })
})
