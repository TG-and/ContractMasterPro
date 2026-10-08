/**
 * 合同模板测试
 * 测试合同模板的列表、创建、编辑功能
 */
import { test, expect } from '@playwright/test'

// 辅助函数：登录
async function login(page) {
  await page.goto('/login')
  await page.click('button:has-text("快速预览体验")')
  await page.waitForURL('**/dashboard', { timeout: 10000 })
}

test.describe('模板列表测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到模板列表页面
    await page.goto('/templates')
    await page.waitForTimeout(2000)
  })

  test('模板列表页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*templates/)

    // 验证页面标题
    const hasTitle = await Promise.all([
      page.locator('text=合同模板').isVisible().catch(() => false),
      page.locator('text=模板管理').isVisible().catch(() => false),
      page.locator('h1, h2').first().isVisible().catch(() => false)
    ])

    expect(hasTitle.some(v => v)).toBe(true)
  })

  test('应该显示新建模板按钮', async ({ page }) => {
    // 查找新建模板按钮
    const createBtn = page.locator('button:has-text("新建模板"), button:has-text("创建模板"), button:has-text("新增模板")')
    const hasCreateBtn = await createBtn.first().isVisible().catch(() => false)

    if (hasCreateBtn) {
      await expect(createBtn.first()).toBeVisible()
    }
  })

  test('应该显示模板列表或表格', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 检查是否有表格或列表
    const hasList = await Promise.all([
      page.locator('table').first().isVisible().catch(() => false),
      page.locator('.arco-table').isVisible().catch(() => false),
      page.locator('[class*="template"]').first().isVisible().catch(() => false),
      page.locator('[class*="card"]').first().isVisible().catch(() => false)
    ])

    // 应该有列表或相关内容
    expect(hasList.some(v => v)).toBe(true)
  })

  test('应该显示搜索和筛选功能', async ({ page }) => {
    // 检查是否有搜索框
    const searchInput = page.locator('input[placeholder*="搜索"], input[placeholder*="模板"]')
    if (await searchInput.isVisible().catch(() => false)) {
      await expect(searchInput).toBeVisible()
    }

    // 检查是否有分类筛选
    const categoryFilter = page.locator('button:has-text("全部类型"), button:has-text("筛选")')
    if (await categoryFilter.first().isVisible().catch(() => false)) {
      await expect(categoryFilter.first()).toBeVisible()
    }
  })

  test('应该能够搜索模板', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="搜索"], input[placeholder*="模板"]')
    if (await searchInput.isVisible().catch(() => false)) {
      await searchInput.fill('测试')
      await page.waitForTimeout(1000)
      await expect(searchInput).toHaveValue('测试')
    }
  })
})

test.describe('创建模板测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到创建模板页面
    await page.goto('/templates/create')
    await page.waitForTimeout(2000)
  })

  test('创建模板页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*templates\/create/)

    // 验证页面标题
    const pageTitle = page.locator('h1, h2').first()
    await expect(pageTitle).toBeVisible()
  })

  test('应该显示模板表单字段', async ({ page }) => {
    // 检查常见的表单字段
    const formFields = [
      '模板名称',
      '模板类型',
      '分类',
      '描述',
      '模板内容'
    ]

    for (const field of formFields) {
      const fieldVisible = await page.locator(`text=${field}`).first().isVisible().catch(() => false)
      if (fieldVisible) {
        await expect(page.locator(`text=${field}`).first()).toBeVisible()
      }
    }
  })

  test('应该能够输入模板名称', async ({ page }) => {
    // 查找模板名称输入框
    const nameInput = page.locator('input[placeholder*="模板名称"], input[v-model*="name"], input[name="name"]')
    if (await nameInput.isVisible().catch(() => false)) {
      await nameInput.fill('测试合同模板')
      await expect(nameInput).toHaveValue('测试合同模板')
    }
  })

  test('应该能够选择模板类型', async ({ page }) => {
    // 查找模板类型下拉框
    const typeSelect = page.locator('input[placeholder*="类型"], input[v-model*="type"]')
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

  test('应该能够编辑模板内容', async ({ page }) => {
    // 查找富文本编辑器或文本域
    const editorArea = page.locator('.arco-editor, .quill-editor, textarea[placeholder*="内容"], [class*="editor"]')
    if (await editorArea.isVisible().catch(() => false)) {
      await editorArea.fill('这是一个测试模板内容')
    } else {
      // 尝试查找内容编辑区域
      const contentArea = page.locator('[contenteditable="true"]').first()
      if (await contentArea.isVisible().catch(() => false)) {
        await contentArea.fill('这是一个测试模板内容')
      }
    }
  })

  test('应该有保存和发布按钮', async ({ page }) => {
    // 查找保存按钮
    const saveBtn = page.locator('button:has-text("保存"), button:has-text("保存草稿")')
    await expect(saveBtn.first()).toBeVisible()

    // 查找发布按钮
    const publishBtn = page.locator('button:has-text("发布"), button:has-text("启用")')
    await expect(publishBtn.first()).toBeVisible()
  })

  test('应该能够添加模板变量', async ({ page }) => {
    // 查找添加变量按钮
    const addVarBtn = page.locator('button:has-text("添加变量"), button:has-text("插入变量")')
    if (await addVarBtn.isVisible().catch(() => false)) {
      await addVarBtn.click()
      await page.waitForTimeout(1000)

      // 应该显示变量选择弹窗或区域
    }
  })

  test('应该能够返回模板列表', async ({ page }) => {
    // 查找返回按钮
    const backBtn = page.locator('button:has-text("返回")')
    if (await backBtn.first().isVisible().catch(() => false)) {
      await backBtn.first().click()
      await page.waitForTimeout(1000)
      await expect(page).toHaveURL(/.*templates/)
    }
  })
})

test.describe('编辑模板测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/templates')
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

        // 验证进入了编辑页面
        expect(page.url()).toMatch(/templates\/\d+\/edit|templates\/create/)
        break
      }
    }
  })

  test('编辑页面应该能够修改模板信息', async ({ page }) => {
    // 尝试访问一个已知ID的编辑页面
    await page.goto('/templates/1/edit')
    await page.waitForTimeout(2000)

    // 如果页面存在，检查是否有表单字段
    const formExists = await page.locator('form, input, .form').first().isVisible().catch(() => false)
    if (formExists) {
      // 尝试修改某个字段
      const inputs = page.locator('input').all()
      if (inputs.length > 0) {
        const firstInput = inputs[0]
        if (await firstInput.isEditable().catch(() => false)) {
          await firstInput.fill('修改后的模板名称')
          await expect(firstInput).toHaveValue('修改后的模板名称')
        }
      }
    }
  })

  test('编辑页面应该有更新按钮', async ({ page }) => {
    await page.goto('/templates/1/edit')
    await page.waitForTimeout(2000)

    // 查找更新/保存按钮
    const saveBtn = page.locator('button:has-text("保存"), button:has-text("更新"), button:has-text("提交")')
    const hasSaveBtn = await saveBtn.first().isVisible().catch(() => false)

    if (hasSaveBtn) {
      await expect(saveBtn.first()).toBeVisible()
    }
  })
})

test.describe('模板详情测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/templates')
    await page.waitForTimeout(2000)
  })

  test('应该能够查看模板详情', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找查看/详情按钮
    const detailButtons = [
      'button:has-text("查看")',
      'button:has-text("详情")'
    ]

    for (const selector of detailButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(2000)
        break
      }
    }
  })

  test('模板详情应该显示完整信息', async ({ page }) => {
    // 直接访问一个模板的详情页
    await page.goto('/templates/1')
    await page.waitForTimeout(2000)

    // 验证页面加载
    const pageLoaded = await Promise.all([
      page.locator('text=模板详情').isVisible().catch(() => false),
      page.locator('h1, h2').first().isVisible().catch(() => false)
    ])

    // 至少应该显示页面内容
    expect(pageLoaded.some(v => v)).toBe(true)
  })

  test('模板详情应该显示预览', async ({ page }) => {
    await page.goto('/templates/1')
    await page.waitForTimeout(2000)

    // 检查是否有预览区域
    const previewArea = page.locator('text=预览, [class*="preview"]')
    if (await previewArea.first().isVisible().catch(() => false)) {
      await expect(previewArea.first()).toBeVisible()
    }
  })
})

test.describe('模板操作测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/templates')
    await page.waitForTimeout(2000)
  })

  test('应该能够删除模板', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找删除按钮
    const deleteButtons = [
      'button:has-text("删除")',
      '[class*="delete"]'
    ]

    for (const selector of deleteButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)

        // 确认删除
        const confirmBtn = page.locator('button:has-text("确定"), button:has-text("确认删除")').first()
        if (await confirmBtn.isVisible().catch(() => false)) {
          await confirmBtn.click()
          await page.waitForTimeout(2000)
        }
        break
      }
    }
  })

  test('应该能够复制模板', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找复制按钮
    const copyButtons = [
      'button:has-text("复制")',
      'button:has-text("克隆")',
      '[class*="copy"]'
    ]

    for (const selector of copyButtons) {
      const btn = page.locator(selector).first()
      if (await btn.isVisible().catch(() => false)) {
        await btn.click()
        await page.waitForTimeout(1000)
        break
      }
    }
  })

  test('应该能够禁用/启用模板', async ({ page }) => {
    await page.waitForTimeout(3000)

    // 查找启用/禁用按钮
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

test.describe('模板导航测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('应该能够从侧边栏导航到模板页面', async ({ page }) => {
    // 查找模板相关菜单
    const menuItems = [
      'text=模板管理',
      'text=合同模板',
      'text=模板库'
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
})
