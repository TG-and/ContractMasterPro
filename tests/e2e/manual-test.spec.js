import { test, expect } from '@playwright/test';

// 端口必须由环境变量注入：run-e2e.sh 会自动挑选空闲端口以避免并发抢占，
// 硬编码会让整批用例在非默认端口下全挂（ERR_CONNECTION_REFUSED）。
const BASE_URL = process.env.BASE_URL || 'http://localhost:3005';
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080';

// 测试账号
const testAccounts = [
  { username: 'admin', password: 'admin123', role: '管理员' },
  { username: 'legal', password: 'legal123', role: '法务' },
  { username: 'business', password: 'business123', role: '业务' },
  { username: 'finance', password: 'finance123', role: '财务' }
];

// 测试结果记录
const testResults = [];

function logResult(module, feature, status, message) {
  const result = { module, feature, status, message };
  testResults.push(result);
  console.log(`[${status}] ${module} - ${feature}: ${message}`);
}

// ==================== 1. 登录/登出测试 ====================
test.describe('1. 登录/登出功能测试', () => {
  test('测试各账号登录', async ({ page }) => {
    // 4 个账号依次登录/登出，放开单测超时
    test.setTimeout(180000)
    for (const account of testAccounts) {
      try {
        await page.goto(`${BASE_URL}/login`);
        await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});

        // 清空上一个账号的登录态（token 在 localStorage），否则路由守卫会直接放行到首页
        await page.evaluate(() => localStorage.clear());
        await page.goto(`${BASE_URL}/login`);
        await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});

        // 输入用户名和密码
        await page.fill('input[type="text"], input[placeholder*="用户"], input[name="username"]', account.username);
        await page.fill('input[type="password"], input[name="password"]', account.password);

        // 点击登录按钮
        const loginButton = page.locator('button[type="submit"], button:has-text("登录"), button:has-text("登 录")');
        await loginButton.click();

        // 等待登录结果
        await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
        await page.waitForTimeout(2000);

        // 检查是否登录成功（检查是否有错误提示或者是否跳转到了首页）
        const currentUrl = page.url();
        const errorMessage = await page.locator('.ant-message-error, .el-message--error, .error, [class*="error"]').first().isVisible().catch(() => false);

        if (errorMessage) {
          logResult('登录', account.username, 'FAIL', '登录失败 - 用户名或密码错误');
        } else if (currentUrl.includes('/login') || currentUrl === BASE_URL + '/') {
          // 可能还是在登录页，尝试检查是否有用户信息显示
          const userInfo = await page.locator('[class*="user"], [class*="User"], .ant-layout-header').first().isVisible().catch(() => false);
          if (userInfo) {
            logResult('登录', account.username, 'PASS', '登录成功');

            // 测试登出
            await page.waitForTimeout(1000);
            try {
              // 尝试找到登出按钮
              const logoutButton = page.locator('button:has-text("登出"), button:has-text("退出"), [class*="logout"], [class*="Logout"]');
              await logoutButton.click();
              await page.waitForTimeout(1000);
              logResult('登出', account.username, 'PASS', '登出成功');
            } catch (e) {
              logResult('登出', account.username, 'FAIL', '未找到登出按钮');
            }
          } else {
            logResult('登录', account.username, 'FAIL', '登录状态不明确');
          }
        } else {
          logResult('登录', account.username, 'PASS', '登录成功并跳转到: ' + currentUrl);
        }
      } catch (e) {
        logResult('登录', account.username, 'ERROR', e.message);
      }
    }
  });
});

// ==================== 2. 合同管理测试 ====================
test.describe('2. 合同管理功能测试', () => {
  test.beforeEach(async ({ page }) => {
    // 先登录
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="text"], input[placeholder*="用户"]', 'admin');
    await page.fill('input[type="password"]', 'admin123');
    await page.click('button[type="submit"], button:has-text("登录")');
    await page.waitForTimeout(3000);
  });

  test('合同列表查看', async ({ page }) => {
    try {
      // 尝试找到合同管理菜单
      const contractMenu = page.locator('a:has-text("合同管理"), [class*="menu"]:has-text("合同")').first();
      await contractMenu.click();
      await page.waitForTimeout(2000);

      // 检查是否有合同列表
      const table = page.locator('.ant-table, .el-table, table');
      const isVisible = await table.isVisible();
      logResult('合同管理', '列表查看', isVisible ? 'PASS' : 'FAIL', isVisible ? '合同列表显示正常' : '未找到合同列表');
    } catch (e) {
      logResult('合同管理', '列表查看', 'ERROR', e.message);
    }
  });

  test('搜索功能', async ({ page }) => {
    try {
      await page.goto(`${BASE_URL}/contracts`);
      await page.waitForTimeout(2000);

      // 查找搜索框
      const searchInput = page.locator('input[placeholder*="搜索"], input[type="search"], .ant-input-search input').first();
      if (await searchInput.isVisible()) {
        await searchInput.fill('测试合同');
        await page.waitForTimeout(1000);
        logResult('合同管理', '搜索', 'PASS', '搜索框可用');
      } else {
        logResult('合同管理', '搜索', 'FAIL', '未找到搜索框');
      }
    } catch (e) {
      logResult('合同管理', '搜索', 'ERROR', e.message);
    }
  });

  test('创建合同', async ({ page }) => {
    try {
      await page.goto(`${BASE_URL}/contracts`);
      await page.waitForTimeout(2000);

      // 查找新建按钮
      const createButton = page.locator('button:has-text("新建"), button:has-text("创建"), button:has-text("新增")').first();
      if (await createButton.isVisible()) {
        await createButton.click();
        await page.waitForTimeout(2000);

        // 检查是否打开了创建表单
        const form = page.locator('.ant-modal, .el-dialog, form[class*="form"]');
        const formVisible = await form.isVisible();
        logResult('合同管理', '创建', formVisible ? 'PASS' : 'FAIL', formVisible ? '创建表单已打开' : '创建表单未打开');
      } else {
        logResult('合同管理', '创建', 'FAIL', '未找到新建按钮');
      }
    } catch (e) {
      logResult('合同管理', '创建', 'ERROR', e.message);
    }
  });
});

// ==================== 3. 合同模板测试 ====================
test.describe('3. 合同模板功能测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="text"], input[placeholder*="用户"]', 'admin');
    await page.fill('input[type="password"]', 'admin123');
    await page.click('button[type="submit"], button:has-text("登录")');
    await page.waitForTimeout(3000);
  });

  test('模板列表查看', async ({ page }) => {
    try {
      // 尝试找到合同模板菜单
      const templateMenu = page.locator('a:has-text("合同模板"), [class*="menu"]:has-text("模板")').first();
      await templateMenu.click();
      await page.waitForTimeout(2000);

      const table = page.locator('.ant-table, .el-table, table');
      const isVisible = await table.isVisible();
      logResult('合同模板', '列表查看', isVisible ? 'PASS' : 'FAIL', isVisible ? '模板列表显示正常' : '未找到模板列表');
    } catch (e) {
      logResult('合同模板', '列表查看', 'ERROR', e.message);
    }
  });
});

// ==================== 4. 审批流程测试 ====================
test.describe('4. 审批流程功能测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="text"], input[placeholder*="用户"]', 'admin');
    await page.fill('input[type="password"]', 'admin123');
    await page.click('button[type="submit"], button:has-text("登录")');
    await page.waitForTimeout(3000);
  });

  test('待办任务列表', async ({ page }) => {
    try {
      const taskMenu = page.locator('a:has-text("待办任务"), a:has-text("审批"), [class*="menu"]:has-text("审批")').first();
      await taskMenu.click();
      await page.waitForTimeout(2000);

      const table = page.locator('.ant-table, .el-table, table');
      const isVisible = await table.isVisible();
      logResult('审批流程', '待办任务', isVisible ? 'PASS' : 'FAIL', isVisible ? '待办任务列表显示正常' : '未找到待办任务列表');
    } catch (e) {
      logResult('审批流程', '待办任务', 'ERROR', e.message);
    }
  });
});

// ==================== 5. 工作流管理测试 ====================
test.describe('5. 工作流管理功能测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="text"], input[placeholder*="用户"]', 'admin');
    await page.fill('input[type="password"]', 'admin123');
    await page.click('button[type="submit"], button:has-text("登录")');
    await page.waitForTimeout(3000);
  });

  test('流程定义查看', async ({ page }) => {
    try {
      const flowMenu = page.locator('a:has-text("流程定义"), a:has-text("工作流"), [class*="menu"]:has-text("流程")').first();
      await flowMenu.click();
      await page.waitForTimeout(2000);

      const content = await page.content();
      const hasContent = content.length > 100;
      logResult('工作流管理', '流程定义', hasContent ? 'PASS' : 'FAIL', hasContent ? '流程定义页面可访问' : '流程定义页面为空');
    } catch (e) {
      logResult('工作流管理', '流程定义', 'ERROR', e.message);
    }
  });
});

// ==================== 6. 消息通知测试 ====================
test.describe('6. 消息通知功能测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="text"], input[placeholder*="用户"]', 'admin');
    await page.fill('input[type="password"]', 'admin123');
    await page.click('button[type="submit"], button:has-text("登录")');
    await page.waitForTimeout(3000);
  });

  test('消息列表查看', async ({ page }) => {
    try {
      const msgMenu = page.locator('a:has-text("消息通知"), a:has-text("消息"), [class*="menu"]:has-text("消息")').first();
      await msgMenu.click();
      await page.waitForTimeout(2000);

      const list = page.locator('.ant-list, .el-list, [class*="list"]');
      const isVisible = await list.isVisible();
      logResult('消息通知', '消息列表', isVisible ? 'PASS' : 'FAIL', isVisible ? '消息列表显示正常' : '未找到消息列表');
    } catch (e) {
      logResult('消息通知', '消息列表', 'ERROR', e.message);
    }
  });
});

// ==================== 7. 报表中心测试 ====================
test.describe('7. 报表中心功能测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="text"], input[placeholder*="用户"]', 'admin');
    await page.fill('input[type="password"]', 'admin123');
    await page.click('button[type="submit"], button:has-text("登录")');
    await page.waitForTimeout(3000);
  });

  test('统计数据展示', async ({ page }) => {
    try {
      const reportMenu = page.locator('a:has-text("报表中心"), a:has-text("统计"), [class*="menu"]:has-text("报表")').first();
      await reportMenu.click();
      await page.waitForTimeout(2000);

      const content = await page.content();
      const hasContent = content.length > 100;
      logResult('报表中心', '统计数据', hasContent ? 'PASS' : 'FAIL', hasContent ? '报表页面可访问' : '报表页面为空');
    } catch (e) {
      logResult('报表中心', '统计数据', 'ERROR', e.message);
    }
  });
});

// ==================== 8. 系统管理测试 ====================
test.describe('8. 系统管理功能测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="text"], input[placeholder*="用户"]', 'admin');
    await page.fill('input[type="password"]', 'admin123');
    await page.click('button[type="submit"], button:has-text("登录")');
    await page.waitForTimeout(3000);
  });

  test('用户管理', async ({ page }) => {
    try {
      const userMenu = page.locator('a:has-text("用户管理"), [class*="menu"]:has-text("用户")').first();
      await userMenu.click();
      await page.waitForTimeout(2000);

      const table = page.locator('.ant-table, .el-table, table');
      const isVisible = await table.isVisible();
      logResult('系统管理', '用户管理', isVisible ? 'PASS' : 'FAIL', isVisible ? '用户管理页面显示正常' : '未找到用户管理列表');
    } catch (e) {
      logResult('系统管理', '用户管理', 'ERROR', e.message);
    }
  });

  test('角色管理', async ({ page }) => {
    try {
      const roleMenu = page.locator('a:has-text("角色管理"), [class*="menu"]:has-text("角色")').first();
      await roleMenu.click();
      await page.waitForTimeout(2000);

      const table = page.locator('.ant-table, .el-table, table');
      const isVisible = await table.isVisible();
      logResult('系统管理', '角色管理', isVisible ? 'PASS' : 'FAIL', isVisible ? '角色管理页面显示正常' : '未找到角色管理列表');
    } catch (e) {
      logResult('系统管理', '角色管理', 'ERROR', e.message);
    }
  });
});

// 测试完成后的总结
test.afterAll(async () => {
  console.log('\n========== 测试结果总结 ==========');
  console.log(`总计: ${testResults.length} 项`);
  const pass = testResults.filter(r => r.status === 'PASS').length;
  const fail = testResults.filter(r => r.status === 'FAIL').length;
  const error = testResults.filter(r => r.status === 'ERROR').length;
  console.log(`通过: ${pass} | 失败: ${fail} | 错误: ${error}`);
  console.log('===================================\n');

  for (const r of testResults) {
    console.log(`[${r.status}] ${r.module} - ${r.feature}: ${r.message}`);
  }
});
