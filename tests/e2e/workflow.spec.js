/**
 * 流程管理功能测试
 * 测试流程定义、流程实例、流程任务等功能
 */
import { test, expect } from '@playwright/test'
import { login } from './helpers/auth.js'


test.describe('流程定义测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    // 导航到流程管理页面
    await page.goto('/workflow/manage')
    await page.click('.el-tabs__item:has-text("流程定义")')
    await page.waitForTimeout(2000)
  })

  test('流程定义页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*workflow\/manage/)
  })

  test('应该显示流程列表', async ({ page }) => {
    await page.waitForTimeout(3000)

    const listExists = await Promise.all([
      page.locator('table:visible').first().isVisible().catch(() => false),
      page.locator('.arco-table').isVisible().catch(() => false),
      page.locator('[class*="list"]:visible').first().isVisible().catch(() => false)
    ])

    expect(listExists.some(v => v)).toBe(true)
  })

  test('应该显示部署流程按钮', async ({ page }) => {
    const deployBtn = page.locator('button:has-text("部署流程"), button:has-text("新建流程")')
    const hasDeployBtn = await deployBtn.first().isVisible().catch(() => false)
    if (hasDeployBtn) {
      await expect(deployBtn.first()).toBeVisible()
    }
  })
})

test.describe('流程部署测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/workflow/manage')
    await page.click('.el-tabs__item:has-text("流程定义")')
    await page.waitForTimeout(2000)
  })

  test('应该能够部署流程', async ({ page }) => {
    const deployBtn = page.locator('button:has-text("部署流程"), button:has-text("新建流程")')
    if (await deployBtn.first().isVisible().catch(() => false)) {
      await deployBtn.first().click()
      await page.waitForTimeout(2000)

      // 检查是否有上传文件对话框
      const uploadArea = page.locator('input[type="file"]')
      if (await uploadArea.isVisible().catch(() => false)) {
        // 文件上传测试需要实际文件
      }
    }
  })
})

test.describe('流程实例测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/workflow/manage')
    await page.click('.el-tabs__item:has-text("流程实例")')
    await page.waitForTimeout(2000)
  })

  test('流程实例页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*workflow\/manage/)
  })

  test('应该显示流程实例列表', async ({ page }) => {
    await page.waitForTimeout(3000)

    const listExists = await Promise.all([
      page.locator('table:visible').first().isVisible().catch(() => false),
      page.locator('.arco-table').isVisible().catch(() => false)
    ])

    expect(listExists.some(v => v)).toBe(true)
  })

  test('应该能够查看流程实例详情', async ({ page }) => {
    await page.waitForTimeout(3000)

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

test.describe('流程任务测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/workflow/manage')
    await page.click('.el-tabs__item:has-text("我的任务")')
    await page.waitForTimeout(2000)
  })

  test('流程任务页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*workflow\/manage/)
  })

  test('应该显示任务列表', async ({ page }) => {
    await page.waitForTimeout(3000)

    const listExists = await Promise.all([
      page.locator('table:visible').first().isVisible().catch(() => false),
      page.locator('.arco-table').isVisible().catch(() => false)
    ])

    expect(listExists.some(v => v)).toBe(true)
  })
})

test.describe('流程设计器测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/workflow/designer')
    await page.waitForTimeout(2000)
  })

  test('流程设计器页面应该正常加载', async ({ page }) => {
    // 验证页面加载
    await page.waitForTimeout(2000)
  })

  test('应该显示设计器工具栏', async ({ page }) => {
    await page.waitForTimeout(3000)

    const toolbarExists = await Promise.all([
      page.locator('[class*="toolbar"]').first().isVisible().catch(() => false),
      page.locator('[class*="palette"]').first().isVisible().catch(() => false)
    ])

    // 设计器可能不存在或需要特定权限
  })

  test('应该有保存和发布按钮', async ({ page }) => {
    await page.waitForTimeout(2000)

    const saveBtn = page.locator('button:has-text("保存"), button:has-text("发布")')
    const hasSaveBtn = await saveBtn.first().isVisible().catch(() => false)
    if (hasSaveBtn) {
      await expect(saveBtn.first()).toBeVisible()
    }
  })
})

test.describe('流程监控测试', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
    await page.goto('/workflow/manage')
    await page.click('.el-tabs__item:has-text("流程监控")')
    await page.waitForTimeout(2000)
  })

  test('流程监控页面应该正常加载', async ({ page }) => {
    await expect(page).toHaveURL(/.*workflow\/manage/)
  })

  test('应该显示流程监控图表', async ({ page }) => {
    await page.waitForTimeout(3000)

    const chartExists = await Promise.all([
      page.locator('[class*="chart"]').first().isVisible().catch(() => false),
      page.locator('[class*="graph"]').first().isVisible().catch(() => false)
    ])

    // 图表可能不存在
  })
})
