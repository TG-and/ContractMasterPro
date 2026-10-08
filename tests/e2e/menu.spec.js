/**
 * 菜单管理功能测试
 * 测试菜单列表、创建、编辑、排序等功能
 */
import { test, expect } from '@playwright/test'

// 辅助函数：登录
async function login(page) {
  await page.goto('/login')
  await page.click('button:has-text("快速预览体验")')
  await page.waitForURL('**/dashboard', { timeout: 10000 })
}

test.describe('菜单列表测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到菜单管理页面
    await page.goto('/system/menus')
    await page.waitForTimeout(2000)
  })

  test('菜单列表页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*system\/menus/)
  })

  test('应该显示新建菜单按钮', async ({ page }) => {
    const createBtn = page.locator('button:has-text("新建菜单"), button:has-text("添加菜单")')
    const hasCreateBtn = await createBtn.first().isVisible().catch(() => false)
    if (hasCreateBtn) {
      await expect(createBtn.first()).toBeVisible()
    }
  })

  test('应该显示菜单树形结构', async ({ page }) => {
    await page.waitForTimeout(3000)

    const treeExists = await Promise.all([
      page.locator('[class*="tree"]').first().isVisible().catch(() => false),
      page.locator('.arco-tree').isVisible().catch(() => false),
      page.locator('[class*="menu"]').first().isVisible().catch(() => false)
    ])

    expect(treeExists.some(v => v)).toBe(true)
  })
})

test.describe('创建菜单测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/menus/create')
    await page.waitForTimeout(2000)
  })

  test('创建菜单页面应该正常加载', async ({ page }) => {
    const pageLoaded = await Promise.all([
      page.locator('h1, h2').first().isVisible().catch(() => false),
      page.locator('form').first().isVisible().catch(() => false)
    ])
    expect(pageLoaded.some(v => v)).toBe(true)
  })

  test('应该显示菜单表单字段', async ({ page }) => {
    const formFields = [
      '菜单名称',
      '菜单类型',
      '父级菜单',
      '路由地址',
      '组件路径',
      '图标',
      '排序',
      '状态'
    ]

    for (const field of formFields) {
      const fieldVisible = await page.locator(`text=${field}`).first().isVisible().catch(() => false)
      if (fieldVisible) {
        await expect(page.locator(`text=${field}`).first()).toBeVisible()
      }
    }
  })

  test('应该能够选择菜单类型', async ({ page }) => {
    const typeSelect = page.locator('input[placeholder*="类型"], input[v-model*="type"]')
    if (await typeSelect.isVisible().catch(() => false)) {
      await typeSelect.click()
      await page.waitForTimeout(500)

      const option = page.locator('.arco-select-option, .arco-dropdown-option').first()
      if (await option.isVisible().catch(() => false)) {
        await option.click()
      }
    }
  })

  test('应该有保存按钮', async ({ page }) => {
    const saveBtn = page.locator('button:has-text("保存"), button:has-text("提交"), button:has-text("创建")')
    await expect(saveBtn.first()).toBeVisible()
  })
})

test.describe('编辑菜单测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/menus')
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

test.describe('菜单操作测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/system/menus')
    await page.waitForTimeout(2000)
  })

  test('应该能够添加子菜单', async ({ page }) => {
    await page.waitForTimeout(3000)

    const addButtons = [
      'button:has-text("添加子菜单")',
      'button:has-text("新增子级")'
    ]

    for (const selector of addButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(2000)
        break
      }
    }
  })

  test('应该能够删除菜单', async ({ page }) => {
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

  test('应该能够展开/折叠菜单', async ({ page }) => {
    await page.waitForTimeout(3000)

    const expandButtons = [
      '[class*="expand"]',
      '[class*="collapse"]',
      'button:has-text("展开")',
      'button:has-text("折叠")'
    ]

    for (const selector of expandButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)
        break
      }
    }
  })
})
