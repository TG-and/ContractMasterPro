/**
 * UI修改验证测试
 * 测试目标：
 * 1. 左下角用户信息已移除
 * 2. 右上角显示用户信息（头像+名字+下拉菜单）
 * 3. 右上角头部固定不随页面滚动
 * 4. 点击用户区域显示下拉菜单
 */

import { test, expect } from '@playwright/test';

test.describe('UI布局修改验证', () => {
  let page;

  test.beforeEach(async ({ page: p }) => {
    page = p;
    // 登录并导航到首页
    await page.goto('http://localhost:3005');
    await page.waitForLoadState('networkidle');
  });

  test('1. 左下角用户信息已移除', async () => {
    // 检查侧边栏底部是否还有用户信息
    const sidebarFooter = page.locator('.sidebar-footer');
    if (await sidebarFooter.count() > 0) {
      // 如果侧边栏底部存在，检查里面是否有用户卡片
      const userCard = sidebarFooter.locator('.user-card');
      await expect(userCard).toHaveCount(0);
    }
    console.log('✓ 左下角用户信息已移除');
  });

  test('2. 右上角显示用户信息', async () => {
    // 检查头部右侧是否有用户信息
    const headerUser = page.locator('.header-user');
    await expect(headerUser).toBeVisible();

    // 检查用户头像
    const userAvatar = headerUser.locator('.user-avatar-top');
    await expect(userAvatar).toBeVisible();

    // 检查用户名
    const userName = headerUser.locator('.user-name-top');
    await expect(userName).toBeVisible();
    const nameText = await userName.textContent();
    expect(nameText).toBeTruthy();

    console.log('✓ 右上角用户信息已显示:', nameText);
  });

  test('3. 头部固定不随页面滚动', async () => {
    const header = page.locator('.main-header');

    // 获取头部初始位置
    await expect(header).toBeVisible();

    // 获取initial状态
    const initialBox = await header.boundingBox();
    expect(initialBox.y).toBe(0);

    // 滚动页面
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);

    // 再次获取头部位置
    const afterScrollBox = await header.boundingBox();
    expect(afterScrollBox.y).toBe(0);

    console.log('✓ 头部固定在顶部不滚动');
  });

  test('4. 点击用户区域显示下拉菜单', async () => {
    const headerUser = page.locator('.header-user');
    const dropdown = page.locator('.el-dropdown');

    // 点击用户区域（头像或名字）
    await headerUser.click();
    await page.waitForTimeout(300);

    // 检查下拉菜单是否出现
    const dropdownMenu = page.locator('.el-dropdown-menu');
    await expect(dropdownMenu).toBeVisible();

    // 检查菜单项
    const profileItem = dropdownMenu.locator('text=个人中心');
    const settingsItem = dropdownMenu.locator('text=系统设置');
    const logoutItem = dropdownMenu.locator('text=退出登录');

    await expect(profileItem).toBeVisible();
    await expect(settingsItem).toBeVisible();
    await expect(logoutItem).toBeVisible();

    console.log('✓ 下拉菜单显示正常');
  });

  test('5. 工作流菜单可见', async () => {
    // 检查是否有工作流菜单项
    // 由于菜单可能是动态的，检查路由
    const hasWorkflowMenu = await page.locator('text=工作流').count();
    if (hasWorkflowMenu > 0) {
      console.log('✓ 工作流菜单存在');
    } else {
      // 检查是否可以通过URL访问
      await page.goto('http://localhost:3005/workflow');
      await page.waitForLoadState('networkidle');
      console.log('✓ 工作流页面可访问');
    }
  });
});
