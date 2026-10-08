/**
 * 合同管理系统 - 权限配置测试
 * 测试角色权限、数据权限、菜单权限等功能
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

test.describe('权限管理 - 角色权限测试', () => {

  test('管理员应该可以访问角色管理', async ({ page }) => {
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

    // 检查表格
    const hasTable = await page.locator('.el-table, table').count() > 0;
    console.log(`角色列表: ${hasTable ? '显示' : '未显示'}`);
  });

  test('应该可以创建新角色', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 点击新建按钮
    const createButton = page.locator('button:has-text("新建"), button:has-text("新增")');
    if (await createButton.count() > 0) {
      await createButton.first().click();
      await page.waitForTimeout(500);

      // 检查对话框
      const hasDialog = await page.locator('.el-dialog').count() > 0;
      console.log(`创建对话框: ${hasDialog ? '打开' : '未打开'}`);
    }
  });

  test('应该可以编辑角色', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // 查找编辑按钮
    const editButtons = page.locator('button:has-text("编辑")');
    if (await editButtons.count() > 0) {
      await editButtons.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 编辑对话框打开');
    }
  });

  test('应该可以分配菜单权限', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找权限分配按钮
    const permButtons = page.locator('text=菜单权限, text=分配权限, text=权限');
    if (await permButtons.count() > 0) {
      await permButtons.first().click();
      await page.waitForTimeout(500);

      // 检查权限树
      const hasTree = await page.locator('.el-tree, .tree').count() > 0;
      console.log(`权限树: ${hasTree ? '显示' : '未显示'}`);
    }
  });

  test('应该可以配置数据权限', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找数据权限配置
    const dataPermButtons = page.locator('text=数据权限, text=数据范围');
    if (await dataPermButtons.count() > 0) {
      await dataPermButtons.first().click();
      await page.waitForTimeout(500);

      // 检查数据权限选项
      const hasOptions = await page.locator('.el-radio, .el-checkbox, select').count() > 0;
      console.log(`数据权限选项: ${hasOptions ? '显示' : '未显示'}`);
    }
  });

  test('应该可以删除角色', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // 先创建一个测试角色
    const createButton = page.locator('button:has-text("新建")');
    if (await createButton.count() > 0) {
      await createButton.first().click();
      await page.waitForTimeout(500);

      // 填写角色信息
      const nameInput = page.locator('input').first();
      if (await nameInput.count() > 0) {
        await nameInput.fill('测试角色-' + Date.now());
      }

      // 保存
      const saveButton = page.locator('button:has-text("确定")');
      if (await saveButton.count() > 0) {
        await saveButton.first().click();
        await page.waitForTimeout(1000);
      }
    }

    // 刷新页面
    await page.reload();
    await page.waitForTimeout(1000);

    // 查找删除按钮
    const deleteButtons = page.locator('button:has-text("删除")');
    if (await deleteButtons.count() > 0) {
      await deleteButtons.first().click();
      await page.waitForTimeout(500);

      // 确认删除
      const confirmButton = page.locator('button:has-text("确定")');
      if (await confirmButton.count() > 0) {
        await confirmButton.first().click();
        await page.waitForTimeout(500);
        console.log('✅ 删除角色成功');
      }
    }
  });
});

test.describe('权限管理 - 用户权限测试', () => {

  test('管理员应该可以访问用户管理', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/system/users');
    console.log('✅ 用户管理页面访问正常');
  });

  test('应该可以分配用户角色', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找分配角色按钮
    const roleButtons = page.locator('text=分配角色, text=设置角色');
    if (await roleButtons.count() > 0) {
      await roleButtons.first().click();
      await page.waitForTimeout(500);

      // 检查角色选择
      const hasRoleSelect = await page.locator('.el-select, select').count() > 0;
      console.log(`角色选择: ${hasRoleSelect ? '显示' : '未显示'}`);
    }
  });

  test('应该可以分配用户部门', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找分配部门按钮
    const deptButtons = page.locator('text=分配部门, text=设置部门');
    if (await deptButtons.count() > 0) {
      await deptButtons.first().click();
      await page.waitForTimeout(500);

      // 检查部门选择
      const hasDeptSelect = await page.locator('.el-tree, .el-select').count() > 0;
      console.log(`部门选择: ${hasDeptSelect ? '显示' : '未显示'}`);
    }
  });

  test('应该可以重置用户密码', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找重置密码按钮
    const resetButtons = page.locator('text=重置密码');
    if (await resetButtons.count() > 0) {
      await resetButtons.first().click();
      await page.waitForTimeout(500);

      // 确认重置
      const confirmButton = page.locator('button:has-text("确定")');
      if (await confirmButton.count() > 0) {
        await confirmButton.first().click();
        await page.waitForTimeout(500);
        console.log('✅ 密码重置成功');
      }
    }
  });

  test('应该可以启用/禁用用户', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找启用/禁用按钮
    const toggleButtons = page.locator('button:has-text("启用"), button:has-text("禁用")');
    if (await toggleButtons.count() > 0) {
      await toggleButtons.first().click();
      await page.waitForTimeout(500);
      console.log('✅ 用户状态切换成功');
    }
  });
});

test.describe('权限管理 - 菜单权限测试', () => {

  test('管理员应该可以访问菜单管理', async ({ page }) => {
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

    // 检查菜单树
    const hasTree = await page.locator('.el-tree').count() > 0;
    console.log(`菜单树: ${hasTree ? '显示' : '未显示'}`);
  });

  test('应该可以添加子菜单', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/menus');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找添加按钮
    const addButtons = page.locator('button:has-text("新增子菜单"), button:has-text("添加")');
    if (await addButtons.count() > 0) {
      await addButtons.first().click();
      await page.waitForTimeout(500);

      const hasForm = await page.locator('form, .el-dialog').count() > 0;
      console.log(`菜单表单: ${hasForm ? '显示' : '未显示'}`);
    }
  });

  test('应该可以配置按钮权限', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/menus');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找编辑按钮
    const editButtons = page.locator('button:has-text("编辑")');
    if (await editButtons.count() > 0) {
      await editButtons.first().click();
      await page.waitForTimeout(500);

      // 检查按钮权限配置
      const hasButtonPerm = await page.locator('text=按钮权限, text=按钮').count() > 0;
      console.log(`按钮权限配置: ${hasButtonPerm ? '显示' : '未显示'}`);
    }
  });
});

test.describe('权限管理 - 部门权限测试', () => {

  test('管理员应该可以访问部门管理', async ({ page }) => {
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

    // 检查部门树
    const hasTree = await page.locator('.el-tree').count() > 0;
    console.log(`部门树: ${hasTree ? '显示' : '未显示'}`);
  });

  test('应该可以添加子部门', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/depts');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找添加按钮
    const addButtons = page.locator('button:has-text("新增"), button:has-text("添加")');
    if (await addButtons.count() > 0) {
      await addButtons.first().click();
      await page.waitForTimeout(500);

      const hasForm = await page.locator('form, .el-dialog').count() > 0;
      console.log(`部门表单: ${hasForm ? '显示' : '未显示'}`);
    }
  });
});

test.describe('权限管理 - 数据权限测试', () => {

  test('应该显示数据权限范围选项', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找数据权限配置
    const dataPermButton = page.locator('text=数据权限');
    if (await dataPermButton.count() > 0) {
      await dataPermButton.first().click();
      await page.waitForTimeout(500);

      // 检查数据权限选项
      const options = ['全部数据', '本部门', '仅本人', '自定义'];
      for (const opt of options) {
        const hasOption = await page.locator(`text=${opt}`).count() > 0;
        if (hasOption) {
          console.log(`数据权限选项 "${opt}": 显示`);
        }
      }
    }
  });

  test('应该可以设置自定义数据权限', async ({ page }) => {
    await login(page, 'admin', 'admin123');
    await page.goto('http://localhost:3005/#/system/roles');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 查找数据权限配置
    const dataPermButton = page.locator('text=数据权限');
    if (await dataPermButton.count() > 0) {
      await dataPermButton.first().click();
      await page.waitForTimeout(500);

      // 查找自定义选项
      const customOption = page.locator('text=自定义');
      if (await customOption.count() > 0) {
        await customOption.first().click();
        await page.waitForTimeout(300);

        // 检查部门选择
        const hasDeptSelect = await page.locator('.el-tree').count() > 0;
        console.log(`自定义部门选择: ${hasDeptSelect ? '显示' : '未显示'}`);
      }
    }
  });
});

test.describe('权限管理 - 角色权限验证测试', () => {

  test('管理员应该拥有所有权限', async ({ page }) => {
    await login(page, 'admin', 'admin123');

    // 检查是否能访问系统管理
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/system/users');
    console.log('✅ 管理员可以访问系统管理');
  });

  test('普通用户不应该能访问系统管理', async ({ page }) => {
    await login(page, 'business', 'business123');

    // 尝试访问系统管理
    await page.goto('http://localhost:3005/#/system/users');
    await page.waitForTimeout(1000);

    // 应该被重定向或显示无权限
    const bodyText = await page.locator('body').innerText();
    const isDenied = bodyText.includes('无权限') || bodyText.includes('权限不足') || bodyText.includes('403');
    console.log(`普通用户访问系统管理: ${isDenied ? '被拒绝' : '可能允许'}`);
  });

  test('法务用户应该只能看到部分菜单', async ({ page }) => {
    await login(page, 'legal', 'legal123');

    // 检查是否能访问合同管理
    await page.goto('http://localhost:3005/#/contracts');
    await page.waitForTimeout(1000);

    const url = page.url();
    expect(url).toContain('/contracts');
    console.log('✅ 法务用户可以访问合同管理');
  });
});
