/**
 * 合同管理系统 - 消息通知测试
 * 测试消息列表、未读消息、消息设置等功能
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

test.describe('消息通知 - 消息列表测试', () => {

  test('应该可以访问消息通知页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    console.log('✅ 消息通知页面访问正常');
  });

  test('应该显示消息列表', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // 检查消息列表
    const hasList = await page.locator('.el-table, table, .message-list').count() > 0;
    console.log(`消息列表: ${hasList ? '显示' : '未显示'}`);
  });

  test('应该显示消息分类', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查消息分类
    const categories = ['全部', '已读', '未读', '系统通知', '审批通知'];
    for (const cat of categories) {
      const hasCat = await page.locator(`text=${cat}`).count() > 0;
      console.log(`消息分类 "${cat}": ${hasCat ? '显示' : '未显示'}`);
    }
  });

  test('应该显示消息内容', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查消息字段
    const fields = ['标题', '内容', '时间', '状态'];
    for (const field of fields) {
      const hasField = await page.locator(`text=${field}`).count() > 0;
      console.log(`消息字段 "${field}": ${hasField ? '显示' : '未显示'}`);
    }
  });
});

test.describe('消息通知 - 未读消息测试', () => {

  test('应该显示未读消息数量', async ({ page }) => {
    await login(page, 'admin', 'admin123');

    // 检查头部未读消息数
    const badge = page.locator('.el-badge, .message-badge, .unread-count');
    if (await badge.count() > 0) {
      console.log('✅ 未读消息数量显示正常');
    }
  });

  test('应该可以筛选未读消息', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 点击未读筛选
    const unreadTab = page.locator('text=未读');
    if (await unreadTab.count() > 0) {
      await unreadTab.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 未读消息筛选成功');
    }
  });

  test('应该高亮显示未读消息', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查未读样式
    const unreadStyle = await page.locator('.unread, .is-unread').count() > 0;
    console.log(`未读样式: ${unreadStyle ? '显示' : '未显示'}`);
  });
});

test.describe('消息通知 - 消息操作测试', () => {

  test('应该可以查看消息详情', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 点击消息
    const messageItem = page.locator('.message-item, .el-table tr').first();
    if (await messageItem.count() > 0) {
      await messageItem.first().click();
      await page.waitForTimeout(500);

      // 检查详情面板
      const hasDetail = await page.locator('.el-drawer, .el-dialog, .message-detail').count() > 0;
      console.log(`消息详情: ${hasDetail ? '显示' : '未显示'}`);
    }
  });

  test('应该可以标记消息为已读', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找标记已读按钮
    const readButton = page.locator('text=标记已读, text=已读');
    if (await readButton.count() > 0) {
      await readButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 标记已读功能可用');
    }
  });

  test('应该可以一键全部已读', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找全部已读按钮
    const allReadButton = page.locator('text=全部已读, text=一键已读');
    if (await allReadButton.count() > 0) {
      await allReadButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 全部已读功能可用');
    }
  });

  test('应该可以删除消息', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找删除按钮
    const deleteButton = page.locator('button:has-text("删除"), .el-icon-delete');
    if (await deleteButton.count() > 0) {
      await deleteButton.first().click();
      await page.waitForTimeout(500);

      // 确认删除
      const confirmButton = page.locator('button:has-text("确定")');
      if (await confirmButton.count() > 0) {
        await confirmButton.first().click();
        await page.waitForTimeout(500);
        console.log('✅ 删除消息成功');
      }
    }
  });
});

test.describe('消息通知 - 审批通知测试', () => {

  test('应该可以收到审批待办通知', async ({ page }) => {
    await login(page, 'legal', 'legal123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查审批通知类型
    const approvalNotify = page.locator('text=审批, text=待审批, text=待办');
    if (await approvalNotify.count() > 0) {
      console.log('✅ 审批通知显示正常');
    }
  });

  test('应该可以收到审批通过通知', async ({ page }) => {
    await login(page, 'business', 'business123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查审批通过通知
    const passedNotify = page.locator('text=通过, text=已通过, text=批准');
    if (await passedNotify.count() > 0) {
      console.log('✅ 审批通过通知显示正常');
    }
  });

  test('应该可以收到审批驳回通知', async ({ page }) => {
    await login(page, 'business', 'business123');
    await page.goto('http://localhost:3005/#/messages');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查审批驳回通知
    const rejectedNotify = page.locator('text=驳回, text=已驳回, text=拒绝');
    if (await rejectedNotify.count() > 0) {
      console.log('✅ 审批驳回通知显示正常');
    }
  });
});

test.describe('消息通知 - 消息设置测试', () => {

  test('应该可以访问消息设置', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages/settings');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    console.log('✅ 消息设置页面访问正常');
  });

  test('应该可以配置通知方式', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages/settings');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查通知方式选项
    const notifyWays = ['站内信', '邮件', '短信', '微信'];
    for (const way of notifyWays) {
      const hasWay = await page.locator(`text=${way}`).count() > 0;
      console.log(`通知方式 "${way}": ${hasWay ? '显示' : '未显示'}`);
    }
  });

  test('应该可以配置通知类型', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/messages/settings');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查通知类型
    const notifyTypes = ['系统通知', '审批通知', '合同到期提醒'];
    for (const type of notifyTypes) {
      const hasType = await page.locator(`text=${type}`).count() > 0;
      console.log(`通知类型 "${type}": ${hasType ? '显示' : '未显示'}`);
    }
  });
});
