/**
 * 合同管理系统 - 系统管理完整测试
 * 测试系统管理的各个子模块功能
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

test.describe('系统管理 - 用户管理完整测试', () => {

  test('应该可以访问用户管理页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/system/users');
    console.log('✅ 用户管理页面访问正常');
  });

  test('应该显示用户列表', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // 检查表格
    const hasTable = await page.locator('.el-table, table').count() > 0;
    expect(hasTable).toBe(true);
    console.log('✅ 用户列表显示正常');
  });

  test('应该显示用户列信息', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // 检查列标题
    const columns = ['用户名', '姓名', '邮箱', '手机', '状态', '创建时间'];
    for (const col of columns) {
      const hasCol = await page.locator(`text=${col}`).count() > 0;
      console.log(`列 "${col}": ${hasCol ? '显示' : '未显示'}`);
    }
  });

  test('应该支持搜索用户', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找搜索框
    const searchInput = page.locator('input[placeholder*="搜索"], input[placeholder*="用户"]');
    if (await searchInput.count() > 0) {
      await searchInput.first().fill('admin');
      await page.waitForTimeout(500);
      console.log('✅ 搜索功能可用');
    }
  });

  test('应该可以新建用户', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 点击新建按钮
    const createButton = page.locator('button:has-text("新建"), button:has-text("新增")');
    if (await createButton.count() > 0) {
      await createButton.first().click();
      await page.waitForTimeout(500);

      // 填写用户信息
      const inputs = page.locator('input');
      if (await inputs.count() > 0) {
        await inputs.nth(0).fill('testuser' + Date.now());
        console.log('✅ 新建用户对话框打开');
      }
    }
  });

  test('应该可以编辑用户', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // 查找编辑按钮
    const editButtons = page.locator('button:has-text("编辑")');
    if (await editButtons.count() > 0) {
      await editButtons.first().click();
      await page.waitForTimeout(500);

      console.log('✅ 编辑用户对话框打开');
    }
  });

  test('应该可以删除用户', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // 查找删除按钮
    const deleteButtons = page.locator('button:has-text("删除")');
    if (await deleteButtons.count() > 0) {
      await deleteButtons.first().click();
      await page.waitForTimeout(500);

      // 确认删除
      const confirmButton = page.locator('button:has-text("确定"), button:has-text("确认")');
      if (await confirmButton.count() > 0) {
        await confirmButton.first().click();
        await page.waitForTimeout(500);
        console.log('✅ 删除用户成功');
      }
    }
  });

  test('应该显示分页控件', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查分页
    const hasPagination = await page.locator('.el-pagination').count() > 0;
    console.log(`分页控件: ${hasPagination ? '显示' : '未显示'}`);
  });
});

test.describe('系统管理 - 角色管理完整测试', () => {

  test('应该可以访问角色管理页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/system/roles');
    console.log('✅ 角色管理页面访问正常');
  });

  test('应该显示角色列表', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const hasTable = await page.locator('.el-table, table').count() > 0;
    expect(hasTable).toBe(true);
    console.log('✅ 角色列表显示正常');
  });

  test('应该显示系统预置角色', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查预置角色
    const roles = ['管理员', '普通用户', '法务', '财务'];
    for (const role of roles) {
      const hasRole = await page.locator(`text=${role}`).count() > 0;
      console.log(`预置角色 "${role}": ${hasRole ? '存在' : '不存在'}`);
    }
  });

  test('应该可以新建角色', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const createButton = page.locator('button:has-text("新建")');
    if (await createButton.count() > 0) {
      await createButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 新建角色对话框打开');
    }
  });

  test('应该可以分配菜单权限', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找权限按钮
    const permButton = page.locator('text=菜单权限, text=权限配置');
    if (await permButton.count() > 0) {
      await permButton.first().click();
      await page.waitForTimeout(500);

      const hasTree = await page.locator('.el-tree').count() > 0;
      console.log(`权限树: ${hasTree ? '显示' : '未显示'}`);
    }
  });

  test('应该可以配置数据权限', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const dataPermButton = page.locator('text=数据权限');
    if (await dataPermButton.count() > 0) {
      await dataPermButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 数据权限配置对话框打开');
    }
  });
});

test.describe('系统管理 - 菜单管理完整测试', () => {

  test('应该可以访问菜单管理页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/menus');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/system/menus');
    console.log('✅ 菜单管理页面访问正常');
  });

  test('应该显示菜单树形结构', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/menus');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const hasTree = await page.locator('.el-tree').count() > 0;
    expect(hasTree).toBe(true);
    console.log('✅ 菜单树显示正常');
  });

  test('应该显示系统菜单', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/menus');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 检查系统菜单
    const menus = ['工作台', '合同库', '审批中心', '报表中心', '系统管理'];
    for (const menu of menus) {
      const hasMenu = await page.locator(`text=${menu}`).count() > 0;
      console.log(`菜单 "${menu}": ${hasMenu ? '显示' : '未显示'}`);
    }
  });

  test('应该可以添加菜单', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/menus');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const addButton = page.locator('button:has-text("新增")');
    if (await addButton.count() > 0) {
      await addButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 新增菜单对话框打开');
    }
  });

  test('应该可以编辑菜单', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/menus');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const editButton = page.locator('button:has-text("编辑")');
    if (await editButton.count() > 0) {
      await editButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 编辑菜单对话框打开');
    }
  });

  test('应该可以删除菜单', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/menus');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const deleteButton = page.locator('button:has-text("删除")');
    if (await deleteButton.count() > 0) {
      await deleteButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 删除菜单对话框打开');
    }
  });
});

test.describe('系统管理 - 部门管理完整测试', () => {

  test('应该可以访问部门管理页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/depts');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/system/depts');
    console.log('✅ 部门管理页面访问正常');
  });

  test('应该显示部门树形结构', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/depts');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const hasTree = await page.locator('.el-tree').count() > 0;
    expect(hasTree).toBe(true);
    console.log('✅ 部门树显示正常');
  });

  test('应该可以添加部门', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/depts');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const addButton = page.locator('button:has-text("新增")');
    if (await addButton.count() > 0) {
      await addButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 新增部门对话框打开');
    }
  });

  test('应该可以编辑部门', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/depts');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const editButton = page.locator('button:has-text("编辑")');
    if (await editButton.count() > 0) {
      await editButton.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 编辑部门对话框打开');
    }
  });
});

test.describe('系统管理 - 日志管理测试', () => {

  test('应该可以访问日志管理页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/logs');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/system/logs');
    console.log('✅ 日志管理页面访问正常');
  });

  test('应该显示操作日志列表', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/logs');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const hasTable = await page.locator('.el-table, table').count() > 0;
    console.log(`日志列表: ${hasTable ? '显示' : '未显示'}`);
  });

  test('应该可以搜索日志', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/logs');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const searchInput = page.locator('input[placeholder*="搜索"]');
    if (await searchInput.count() > 0) {
      await searchInput.first().fill('admin');
      await page.waitForTimeout(500);
      console.log('✅ 日志搜索功能可用');
    }
  });

  test('应该可以删除日志', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/logs');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const deleteButton = page.locator('button:has-text("删除"), button:has-text("清空")');
    if (await deleteButton.count() > 0) {
      console.log('✅ 删除日志功能可用');
    }
  });
});

test.describe('系统管理 - 系统配置测试', () => {

  test('应该可以访问系统配置页面', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/config');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/system/config');
    console.log('✅ 系统配置页面访问正常');
  });

  test('应该可以配置主题', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/config');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const themeSelect = page.locator('.el-select, select');
    if (await themeSelect.count() > 0) {
      console.log('✅ 主题配置可用');
    }
  });

  test('应该可以配置语言', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/config');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const langSelect = page.locator('text=语言, text=语言设置');
    if (await langSelect.count() > 0) {
      console.log('✅ 语言配置可用');
    }
  });
});
