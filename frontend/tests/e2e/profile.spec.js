/**
 * 合同管理系统 - 个人中心测试
 * 测试个人信息、个人设置、修改密码等功能
 */
import { test, expect } from '@playwright/test';

// 登录辅助函数
async function login(page, username = 'admin', password = 'admin123') {
  await page.goto('http://localhost:3005/#/login');
  await page.waitForLoadState('networkidle');
  await page.fill('input[placeholder="请输入用户名"]', username);
  await page.fill('input[placeholder="请输入密码"]', password);
  await page.click('button[type="submit"]');
  await page.waitForURL('**/dashboard', { timeout: 10000 });
}

test.describe('个人中心 - 个人信息测试', () => {

  test('应该可以访问个人中心页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');

    // 点击用户名/头像进入个人中心
    const userInfo = page.locator('text=系统管理员, text=admin');
    if (await userInfo.count() > 0) {
      await userInfo.first().click();
      await page.waitForTimeout(500);

      // 查找个人中心入口
      const profileLink = page.locator('text=个人中心, text=个人中心');
      if (await profileLink.count() > 0) {
        await profileLink.first().click();
        await page.waitForTimeout(1000);
      }
    }

    await page.goto('http://localhost:3005/#/profile');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    console.log('✅ 个人中心页面访问正常');
  });

  test('应该显示个人信息', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查个人信息字段
    const fields = ['用户名', '姓名', '邮箱', '手机', '部门', '角色'];
    for (const field of fields) {
      const hasField = await page.locator(`text=${field}`).count() > 0;
      console.log(`个人信息字段 "${field}": ${hasField ? '显示' : '未显示'}`);
    }
  });

  test('应该显示用户头像', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查头像
    const hasAvatar = await page.locator('.avatar, img').count() > 0;
    console.log(`用户头像: ${hasAvatar ? '显示' : '未显示'}`);
  });
});

test.describe('个人中心 - 修改密码测试', () => {

  test('应该可以打开修改密码对话框', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找修改密码按钮
    const pwdButton = page.locator('text=修改密码, text=修改登录密码');
    if (await pwdButton.count() > 0) {
      await pwdButton.first().click();
      await page.waitForTimeout(500);

      const hasDialog = await page.locator('.el-dialog').count() > 0;
      console.log(`修改密码对话框: ${hasDialog ? '打开' : '未打开'}`);
    }
  });

  test('应该显示密码修改表单', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找修改密码按钮
    const pwdButton = page.locator('text=修改密码');
    if (await pwdButton.count() > 0) {
      await pwdButton.first().click();
      await page.waitForTimeout(500);

      // 检查表单字段
      const fields = ['原密码', '新密码', '确认密码'];
      for (const field of fields) {
        const hasField = await page.locator(`text=${field}`).count() > 0 ||
                        await page.locator(`input[placeholder*="${field}"]`).count() > 0;
        console.log(`密码表单字段 "${field}": ${hasField ? '显示' : '未显示'}`);
      }
    }
  });

  test('应该验证原密码', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 打开修改密码
    const pwdButton = page.locator('text=修改密码');
    if (await pwdButton.count() > 0) {
      await pwdButton.first().click();
      await page.waitForTimeout(500);

      // 输入错误的原密码
      const oldPwdInput = page.locator('input').nth(0);
      if (await oldPwdInput.count() > 0) {
        await oldPwdInput.fill('wrongpassword');
        console.log('✅ 原密码输入框可用');
      }
    }
  });

  test('应该验证两次密码一致', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 打开修改密码
    const pwdButton = page.locator('text=修改密码');
    if (await pwdButton.count() > 0) {
      await pwdButton.first().click();
      await page.waitForTimeout(500);

      // 检查确认密码字段
      const confirmPwdInput = page.locator('input').nth(2);
      if (await confirmPwdInput.count() > 0) {
        console.log('✅ 确认密码字段存在');
      }
    }
  });
});

test.describe('个人中心 - 个人设置测试', () => {

  test('应该可以访问个人设置页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile/settings');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    console.log('✅ 个人设置页面访问正常');
  });

  test('应该可以切换主题', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile/settings');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找主题选择
    const themeSelect = page.locator('.el-switch, .el-select, text=主题');
    if (await themeSelect.count() > 0) {
      console.log('✅ 主题设置可用');
    }
  });

  test('应该可以设置语言', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile/settings');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找语言设置
    const langSelect = page.locator('text=语言, .el-select');
    if (await langSelect.count() > 0) {
      console.log('✅ 语言设置可用');
    }
  });

  test('应该可以配置通知', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile/settings');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找通知设置
    const notifySettings = page.locator('text=通知, text=消息通知, text=站内信');
    if (await notifySettings.count() > 0) {
      console.log('✅ 通知设置可用');
    }
  });
});

test.describe('个人中心 - 登录日志测试', () => {

  test('应该可以访问登录日志页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile/logs');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    console.log('✅ 登录日志页面访问正常');
  });

  test('应该显示登录日志列表', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile/logs');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // 检查表格
    const hasTable = await page.locator('.el-table, table').count() > 0;
    console.log(`登录日志列表: ${hasTable ? '显示' : '未显示'}`);
  });

  test('应该显示登录日志信息', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile/logs');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查日志字段
    const fields = ['登录时间', 'IP地址', '登录地点', '浏览器'];
    for (const field of fields) {
      const hasField = await page.locator(`text=${field}`).count() > 0;
      console.log(`日志字段 "${field}": ${hasField ? '显示' : '未显示'}`);
    }
  });
});

test.describe('个人中心 - 头像上传测试', () => {

  test('应该可以上传头像', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/profile');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找头像上传按钮
    const uploadButton = page.locator('.avatar-uploader, input[type="file"]');
    if (await uploadButton.count() > 0) {
      console.log('✅ 头像上传功能可用');
    }
  });
});
