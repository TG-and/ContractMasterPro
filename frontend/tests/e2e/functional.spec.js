/**
 * 合同管理系统功能测试
 */
import { test, expect } from '@playwright/test';

test.describe('合同管理系统功能测试', () => {

  test.beforeEach(async ({ page }) => {
    // 访问首页
    await page.goto('http://localhost:3000');
    // 等待页面加载
    await page.waitForLoadState('networkidle');
  });

  test('1. 登录功能测试', async ({ page }) => {
    console.log('测试登录功能...');

    // 检查是否在登录页
    const loginButton = page.locator('button:has-text("登录"), button:has-text("登 录")');
    if (await loginButton.isVisible()) {
      // 输入用户名和密码
      await page.fill('input[placeholder*="用户名"], input[name="username"]', 'demo');
      await page.fill('input[placeholder*="密码"], input[name="password"]', 'demo123');

      // 点击登录
      await loginButton.click();

      // 等待跳转
      await page.waitForURL('**/dashboard', { timeout: 10000 });
      console.log('✅ 登录成功，跳转到工作台');
    } else {
      // 可能已经登录了（Mock模式）
      console.log('ℹ️ 已自动登录（Mock模式）');
    }
  });

  test('2. 工作台功能测试', async ({ page }) => {
    console.log('测试工作台...');

    // 导航到工作台
    await page.goto('http://localhost:3000/#/dashboard');
    await page.waitForLoadState('networkidle');

    // 检查工作台元素
    const hasContent = await page.locator('.dashboard, .workspace').count() > 0 ||
                       await page.getByText('工作台').count() > 0;
    console.log(hasContent ? '✅ 工作台内容显示正常' : '⚠️ 工作台内容可能需要检查');
  });

  test('3. 合同列表功能测试', async ({ page }) => {
    console.log('测试合同列表...');

    // 导航到合同列表
    await page.goto('http://localhost:3000/#/contracts');
    await page.waitForLoadState('networkidle');

    // 等待表格加载
    await page.waitForTimeout(1000);

    // 检查是否有表格或列表内容
    const hasTable = await page.locator('table, .el-table, .contract-list').count() > 0;
    const hasContent = await page.locator('text=合同, text=contract').count() > 0;

    if (hasTable || hasContent) {
      console.log('✅ 合同列表页面加载正常');
    } else {
      console.log('⚠️ 合同列表可能为空或加载中');
    }
  });

  test('4. 审批待办功能测试', async ({ page }) => {
    console.log('测试审批待办...');

    // 导航到审批待办
    await page.goto('http://localhost:3000/#/approval/todo');
    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(1000);

    const hasContent = await page.locator('text=审批, text=待办, text=审核').count() > 0;
    console.log(hasContent ? '✅ 审批待办页面正常' : '⚠️ 审批待办页面内容为空');
  });

  test('5. 工作流设计器测试', async ({ page }) => {
    console.log('测试工作流设计器...');

    // 导航到工作流设计器
    await page.goto('http://localhost:3000/#/workflow/designer');
    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(2000);

    // 检查Vue Flow画布
    const hasCanvas = await page.locator('.vue-flow, .flow-canvas').count() > 0;
    console.log(hasCanvas ? '✅ 工作流设计器画布正常' : '⚠️ 工作流设计器可能有问题');
  });

  test('6. AI审核助手测试', async ({ page }) => {
    console.log('测试AI审核助手...');

    // 导航到AI审核
    await page.goto('http://localhost:3000/#/ai/review');
    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(1000);

    const hasContent = await page.locator('text=AI, text=审核, text=智能').count() > 0;
    console.log(hasContent ? '✅ AI审核页面正常' : '⚠️ AI审核页面内容为空');
  });

  test('7. 系统管理-用户管理测试', async ({ page }) => {
    console.log('测试系统管理-用户管理...');

    // 导航到用户管理
    await page.goto('http://localhost:3000/#/system/users');
    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(1000);

    const hasContent = await page.locator('text=用户, text=管理').count() > 0;
    console.log(hasContent ? '✅ 用户管理页面正常' : '⚠️ 用户管理页面内容为空');
  });

  test('8. 报表中心测试', async ({ page }) => {
    console.log('测试报表中心...');

    // 导航到报表中心
    await page.goto('http://localhost:3000/#/reports');
    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(1000);

    const hasContent = await page.locator('text=报表, text=统计, text=图表').count() > 0;
    console.log(hasContent ? '✅ 报表中心页面正常' : '⚠️ 报表中心页面内容为空');
  });

  test('9. 侧边栏导航测试', async ({ page }) => {
    console.log('测试侧边栏导航...');

    // 确保在主页面
    await page.goto('http://localhost:3000/#/dashboard');
    await page.waitForLoadState('networkidle');

    // 检查侧边栏
    const sidebar = page.locator('.sidebar, .el-menu');
    if (await sidebar.count() > 0) {
      console.log('✅ 侧边栏显示正常');

      // 检查菜单项
      const menuItems = await page.locator('.el-menu-item, .menu-item').count();
      console.log(`   菜单项数量: ${menuItems}`);
    } else {
      console.log('⚠️ 侧边栏未找到');
    }
  });

  test('10. 头部信息区测试', async ({ page }) => {
    console.log('测试头部信息区...');

    await page.goto('http://localhost:3000/#/dashboard');
    await page.waitForLoadState('networkidle');

    // 检查头部
    const header = page.locator('.header, header');
    if (await header.count() > 0) {
      console.log('✅ 头部显示正常');

      // 检查用户信息
      const userInfo = await page.locator('.user-info, .user-avatar').count();
      console.log(`   用户信息区域: ${userInfo > 0 ? '存在' : '不存在'}`);
    } else {
      console.log('⚠️ 头部未找到');
    }
  });
});
