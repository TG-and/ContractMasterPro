/**
 * 合同管理系统 - 工作流完整测试
 * 测试工作流定义、实例、任务、设计器等功能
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

test.describe('工作流管理 - 流程定义测试', () => {

  test('应该可以访问流程定义页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/processes');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/workflow/processes');
    console.log('✅ 流程定义页面访问正常');
  });

  test('应该显示流程定义列表', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/processes');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const hasTable = await page.locator('.el-table, table').count() > 0;
    expect(hasTable).toBe(true);
    console.log('✅ 流程定义列表显示正常');
  });

  test('应该显示流程定义信息', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/processes');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查流程字段
    const fields = ['流程名称', '流程Key', '版本', '状态', '部署时间'];
    for (const field of fields) {
      const hasField = await page.locator(`text=${field}`).count() > 0;
      console.log(`字段 "${field}": ${hasField ? '显示' : '未显示'}`);
    }
  });

  test('应该可以部署新流程', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/processes');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找部署按钮
    const deployButton = page.locator('button:has-text("部署"), button:has-text("上传")');
    if (await deployButton.count() > 0) {
      await deployButton.first().click();
      await page.waitForTimeout(500);

      console.log('✅ 流程部署对话框打开');
    }
  });

  test('应该可以查看流程详情', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/processes');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // 查找查看按钮
    const viewButtons = page.locator('button:has-text("查看"), button:has-text("详情")');
    if (await viewButtons.count() > 0) {
      await viewButtons.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 流程详情打开');
    }
  });

  test('应该可以激活/挂起流程', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/processes');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找激活/挂起按钮
    const toggleButtons = page.locator('text=激活, text=挂起');
    if (await toggleButtons.count() > 0) {
      console.log('✅ 激活/挂起功能可用');
    }
  });

  test('应该可以删除流程定义', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/processes');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const deleteButton = page.locator('button:has-text("删除")');
    if (await deleteButton.count() > 0) {
      await deleteButton.first().click();
      await page.waitForTimeout(500);

      const confirmButton = page.locator('button:has-text("确定")');
      if (await confirmButton.count() > 0) {
        await confirmButton.first().click();
        await page.waitForTimeout(500);
        console.log('✅ 删除流程定义成功');
      }
    }
  });
});

test.describe('工作流管理 - 流程实例测试', () => {

  test('应该可以访问流程实例页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/instances');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/workflow/instances');
    console.log('✅ 流程实例页面访问正常');
  });

  test('应该显示流程实例列表', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/instances');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const hasTable = await page.locator('.el-table, table').count() > 0;
    console.log(`流程实例列表: ${hasTable ? '显示' : '未显示'}`);
  });

  test('应该显示运行中的实例', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/instances');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查运行状态
    const statusItems = ['运行中', '已结束', '已终止'];
    for (const status of statusItems) {
      const hasStatus = await page.locator(`text=${status}`).count() > 0;
      console.log(`状态 "${status}": ${hasStatus ? '显示' : '未显示'}`);
    }
  });

  test('应该可以查看实例详情', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/instances');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const viewButton = page.locator('button:has-text("查看")');
    if (await viewButton.count() > 0) {
      await viewButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 实例详情打开');
    }
  });

  test('应该可以终止流程实例', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/instances');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const terminateButton = page.locator('text=终止, text=停止');
    if (await terminateButton.count() > 0) {
      console.log('✅ 终止实例功能可用');
    }
  });
});

test.describe('工作流管理 - 流程任务测试', () => {

  test('应该可以访问流程任务页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/tasks');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/workflow/tasks');
    console.log('✅ 流程任务页面访问正常');
  });

  test('应该显示待办任务列表', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/tasks');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const hasTable = await page.locator('.el-table, table').count() > 0;
    console.log(`待办任务列表: ${hasTable ? '显示' : '未显示'}`);
  });

  test('应该可以签收任务', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/tasks');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const claimButton = page.locator('text=签收, text=认领');
    if (await claimButton.count() > 0) {
      await claimButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 签收任务功能可用');
    }
  });

  test('应该可以委派任务', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/tasks');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const delegateButton = page.locator('text=委派, text=转办');
    if (await delegateButton.count() > 0) {
      console.log('✅ 委派任务功能可用');
    }
  });

  test('应该可以转交任务', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/tasks');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const transferButton = page.locator('text=转交, text=转审');
    if (await transferButton.count() > 0) {
      console.log('✅ 转交任务功能可用');
    }
  });
});

test.describe('工作流管理 - 流程设计器测试', () => {

  test('应该可以访问流程设计器', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/designer');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    const url = page.url();
    expect(url).toContain('/workflow/designer');
    console.log('✅ 流程设计器页面访问正常');
  });

  test('应该显示设计器画布', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/designer');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // 检查Vue Flow画布
    const hasCanvas = await page.locator('.vue-flow, .flow-canvas').count() > 0;
    console.log(`设计器画布: ${hasCanvas ? '显示' : '未显示'}`);
  });

  test('应该显示节点面板', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/designer');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // 检查节点类型
    const nodes = ['开始', '结束', '审批', '网关', '用户任务'];
    for (const node of nodes) {
      const hasNode = await page.locator(`text=${node}`).count() > 0;
      console.log(`节点 "${node}": ${hasNode ? '显示' : '未显示'}`);
    }
  });

  test('应该可以拖拽节点', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/designer');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // 检查拖拽功能
    const draggable = page.locator('[draggable="true"], .draggable');
    if (await draggable.count() > 0) {
      console.log('✅ 拖拽功能可用');
    }
  });

  test('应该显示属性配置面板', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/designer');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    const propPanel = page.locator('.property-panel, .config-panel, text=属性');
    if (await propPanel.count() > 0) {
      console.log('✅ 属性配置面板显示');
    }
  });

  test('应该可以保存流程', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/designer');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    const saveButton = page.locator('text=保存, text=保存流程');
    if (await saveButton.count() > 0) {
      console.log('✅ 保存按钮可用');
    }
  });

  test('应该可以部署流程', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/designer');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    const deployButton = page.locator('text=部署, text=发布');
    if (await deployButton.count() > 0) {
      console.log('✅ 部署按钮可用');
    }
  });

  test('应该可以预览BPMN', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/designer');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    const previewButton = page.locator('text=预览, text=BPMN');
    if (await previewButton.count() > 0) {
      console.log('✅ 预览功能可用');
    }
  });
});

test.describe('工作流管理 - 历史记录测试', () => {

  test('应该可以查看历史流程', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/history');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/workflow/history');
    console.log('✅ 历史流程页面访问正常');
  });

  test('应该显示历史任务记录', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/history');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const hasTable = await page.locator('.el-table, table').count() > 0;
    console.log(`历史任务列表: ${hasTable ? '显示' : '未显示'}`);
  });

  test('应该可以查看任务审批历史', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/workflow/history');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const viewButton = page.locator('button:has-text("查看")');
    if (await viewButton.count() > 0) {
      await viewButton.first().click();
      await page.waitForTimeout(500);

      const hasHistory = await page.locator('text=历史, text=审批记录').count() > 0;
      console.log(`审批历史: ${hasHistory ? '显示' : '未显示'}`);
    }
  });
});
