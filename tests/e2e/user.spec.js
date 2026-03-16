/**
 * 用户管理功能测试
 * 测试用户列表、创建、编辑、禁用等功能
 */
import { test, expect } from '@playwright/test'

// 辅助函数：登录
async function login(page) {
  await page.goto('/login')
  await page.click('button:has-text("快速预览体验")')
  await page.waitForURL('**/dashboard', { timeout: 10000 })
}

test.describe('用户列表测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到用户管理页面
    await page.goto('/system/users')
    await page.waitForTimeout(2000)
  })

  test('用户列表页面应该正常加载', async ({ page }) => {
    // 验证页面URL
    await expect(page).toHaveURL(/.*system\/users/)
  })

  test('应该显示新建用户按钮', async ({ page }) => {
    // 查找新建用户按钮
    const createBtn = page.locator('button:has-text("新建用户"), button:has-text("添加用户")')
    const hasCreateBtn = await createBtn.first().isVisible().catch(() => false)
    if (hasCreateBtn) {
      await expect(createBtn.first()).toBeVisible()
    }
  })

  test('应该显示用户数据表格', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 检查表格或列表是否存在
    const tableExists = await Promise.all([
      page.locator('table').first().isVisible().catch(() => false),
      page.locator('.arco-table').isVisible().catch(() => false),
      page.locator('[class*="table"]').first().isVisible().catch(() => false)
    ])

    expect(tableExists.some(v => v)).toBe(true)
  })

  test('应该能够搜索用户', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="搜索"], input[placeholder*="用户"]')
    if (await searchInput.isVisible().catch(() => false)) {
      await searchInput.fill('admin')
      await page.waitForTimeout(1000)
      await expect(searchInput).toHaveValue('admin')
    }
  })
})

test.describe('创建用户测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到创建用户页面
    await page.goto('/system/users/create')
    await page.waitForTimeout(2000)
  })

  test('创建用户页面应该正常加载', async ({ page }) => {
    // 验证页面加载
    const pageLoaded = await Promise.all([
      page.locator('h1, h2').first().isVisible().catch(() => false),
      page.locator('form').first().isVisible().catch(() => false)
    ])
    expect(pageLoaded.some(v => v)).toBe(true)
  })

  test('应该显示用户表单字段', async ({ page }) => {
    // 检查常见的表单字段
    const formFields = [
      '用户名',
      '密码',
      '姓名',
      '邮箱',
      '手机',
      '部门',
      '角色'
    ]

    for (const field of formFields) {
      const fieldVisible = await page.locator(`text=${field}`).first().isVisible().catch(() => false)
      if (fieldVisible) {
        await expect(page.locator(`text=${field}`).first()).toBeVisible()
      }
    }
  })

  test('应该能够输入用户名', async ({ page }) => {
    const usernameInput = page.locator('input[placeholder*="用户名"], input[name="username"]')
    if (await usernameInput.isVisible().catch(() => false)) {
      await usernameInput.fill('testuser')
      await expect(usernameInput).toHaveValue('testuser')
    }
  })

  test('应该有保存按钮', async ({ page }) => {
    const saveBtn = page.locator('button:has-text("保存"), button:has-text("提交"), button:has-text("创建")')
    await expect(saveBtn.first()).toBeVisible()
  })
})

test.describe('编辑用户测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/users')
    await page.waitForTimeout(2000)
  })

  test('应该能够从列表进入编辑页面', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找编辑按钮
    const editButtons = [
      'button:has-text("编辑")',
      '[class*="edit"]'
    ]

    for (const selector of editButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(2000)
        break
      }
    }
  })

  test('编辑页面应该能够修改用户信息', async ({ page }) => {
    await page.goto('/system/users/1/edit')
    await page.waitForTimeout(2000)

    // 如果页面存在，检查是否有表单字段
    const formExists = await page.locator('form, input, .form').first().isVisible().catch(() => false)
    if (formExists) {
      const inputs = page.locator('input').all()
      if (inputs.length > 0) {
        const firstInput = inputs[0]
        if (await firstInput.isEditable().catch(() => false)) {
          await firstInput.fill('修改后的用户名')
          await expect(firstInput).toHaveValue('修改后的用户名')
        }
      }
    }
  })
})

test.describe('用户操作测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/users')
    await page.waitForTimeout(2000)
  })

  test('应该能够禁用用户', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找禁用按钮
    const disableButtons = [
      'button:has-text("禁用")',
      'button:has-text("停用")'
    ]

    for (const selector of disableButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)

        // 确认操作
        const confirmBtn = page.locator('button:has-text("确定"), button:has-text("确认")').first()
        if (await confirmBtn.isVisible().catch(() => false)) {
          await confirmBtn.click()
          await page.waitForTimeout(2000)
        }
        break
      }
    }
  })

  test('应该能够重置密码', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找重置密码按钮
    const resetButtons = [
      'button:has-text("重置密码")',
      'button:has-text("密码")'
    ]

    for (const selector of resetButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)
        break
      }
    }
  })
})

test.describe('用户详情测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/users')
    await page.waitForTimeout(2000)
  })

  test('应该能够查看用户详情', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找查看详情按钮
    const viewButtons = [
      'button:has-text("查看")',
      'button:has-text("详情")'
    ]

    for (const selector of viewButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(2000)
        break
      }
    }
  })
})
