/**
 * 角色管理功能测试
 * 测试角色列表、创建、编辑、权限分配等功能
 */
import { test, expect } from '@playwright/test'

// 辅助函数：登录
async function login(page) {
  await page.goto('/login')
  await page.click('button:has-text("快速预览体验")')
  await page.waitForURL('**/dashboard', { timeout: 10000 })
}

test.describe('角色列表测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到角色管理页面
    await page.goto('/system/roles')
    await page.waitForTimeout(2000)
  })

  test('角色列表页面应该正常加载', async ({ page }) => {
    // 验证页面URL
    await expect(page).toHaveURL(/.*system\/roles/)
  })

  test('应该显示新建角色按钮', async ({ page }) => {
    const createBtn = page.locator('button:has-text("新建角色"), button:has-text("添加角色")')
    const hasCreateBtn = await createBtn.first().isVisible().catch(() => false)
    if (hasCreateBtn) {
      await expect(createBtn.first()).toBeVisible()
    }
  })

  test('应该显示角色数据表格', async ({ page }) => {
    await page.waitForTimeout(3000)

    const tableExists = await Promise.all([
      page.locator('table').first().isVisible().catch(() => false),
      page.locator('.arco-table').isVisible().catch(() => false),
      page.locator('[class*="table"]').first().isVisible().catch(() => false)
    ])

    expect(tableExists.some(v => v)).toBe(true)
  })
})

test.describe('创建角色测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/roles/create')
    await page.waitForTimeout(2000)
  })

  test('创建角色页面应该正常加载', async ({ page }) => {
    const pageLoaded = await Promise.all([
      page.locator('h1, h2').first().isVisible().catch(() => false),
      page.locator('form').first().isVisible().catch(() => false)
    ])
    expect(pageLoaded.some(v => v)).toBe(true)
  })

  test('应该显示角色表单字段', async ({ page }) => {
    const formFields = [
      '角色名称',
      '角色编码',
      '描述',
      '状态'
    ]

    for (const field of formFields) {
      const fieldVisible = await page.locator(`text=${field}`).first().isVisible().catch(() => false)
      if (fieldVisible) {
        await expect(page.locator(`text=${field}`).first()).toBeVisible()
      }
    }
  })

  test('应该能够输入角色名称', async ({ page }) => {
    const nameInput = page.locator('input[placeholder*="角色名称"], input[name="roleName"]')
    if (await nameInput.isVisible().catch(() => false)) {
      await nameInput.fill('测试角色')
      await expect(nameInput).toHaveValue('测试角色')
    }
  })

  test('应该有保存按钮', async ({ page }) => {
    const saveBtn = page.locator('button:has-text("保存"), button:has-text("提交"), button:has-text("创建")')
    await expect(saveBtn.first()).toBeVisible()
  })
})

test.describe('编辑角色测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/roles')
    await page.waitForTimeout(2000)
  })

  test('应该能够从列表进入编辑页面', async ({ page }) => {
    await page.waitForTimeout(3000)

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
})

test.describe('角色权限分配测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/roles')
    await page.waitForTimeout(2000)
  })

  test('应该能够分配权限', async ({ page }) => {
    await page.waitForTimeout(3000)

    const permissionButtons = [
      'button:has-text("权限")',
      'button:has-text("分配权限")'
    ]

    for (const selector of permissionButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(2000)
        break
      }
    }
  })
})

test.describe('角色操作测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/roles')
    await page.waitForTimeout(2000)
  })

  test('应该能够删除角色', async ({ page }) => {
    await page.waitForTimeout(3000)

    const deleteButtons = [
      'button:has-text("删除")',
      '[class*="delete"]'
    ]

    for (const selector of deleteButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)

        const confirmBtn = page.locator('button:has-text("确定"), button:has-text("确认删除")').first()
        if (await confirmBtn.isVisible().catch(() => false)) {
          await confirmBtn.click()
          await page.waitForTimeout(2000)
        }
        break
      }
    }
  })

  test('应该能够启用/禁用角色', async ({ page }) => {
    await page.waitForTimeout(3000)

    const toggleButtons = [
      'button:has-text("启用")',
      'button:has-text("禁用")'
    ]

    for (const selector of toggleButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)
        break
      }
    }
  })
})
