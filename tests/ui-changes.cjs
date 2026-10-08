/**
 * 简单的UI验证脚本 - 使用Playwright直接运行
 */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  console.log('开始UI验证测试...\n');

  try {
    // 1. 访问首页
    console.log('1. 访问首页...');
    await page.goto('http://localhost:3005', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    console.log('   ✓ 页面加载成功');

    // 2. 检查左下角用户信息是否已移除
    console.log('\n2. 检查左下角用户信息...');
    const sidebarFooter = await page.$('.sidebar-footer');
    if (sidebarFooter) {
      const userCard = await sidebarFooter.$('.user-card');
      if (userCard) {
        console.log('   ✗ 左下角用户信息仍然存在');
      } else {
        console.log('   ✓ 左下角用户信息已移除');
      }
    } else {
      console.log('   ✓ sidebar-footer元素不存在');
    }

    // 3. 检查右上角用户信息
    console.log('\n3. 检查右上角用户信息...');
    const headerUser = await page.$('.header-user');
    if (headerUser) {
      console.log('   ✓ header-user元素存在');
      const avatar = await headerUser.$('.user-avatar-top');
      const name = await headerUser.$('.user-name-top');
      if (avatar) console.log('   ✓ 用户头像存在');
      if (name) {
        const nameText = await name.textContent();
        console.log(`   ✓ 用户名显示: ${nameText}`);
      }
    } else {
      console.log('   ✗ header-user元素不存在');
    }

    // 4. 检查头部是否固定
    console.log('\n4. 检查头部固定...');
    const header = await page.$('.main-header');
    if (header) {
      const box = await header.boundingBox();
      if (box && box.y === 0) {
        console.log('   ✓ 头部位置y=0（固定）');

        // 滚动测试
        await page.evaluate(() => window.scrollTo(0, 500));
        await page.waitForTimeout(500);
        const afterBox = await header.boundingBox();
        if (afterBox && afterBox.y === 0) {
          console.log('   ✓ 滚动后头部仍在顶部');
        } else {
          console.log(`   ✗ 滚动后头部位置: ${afterBox?.y}`);
        }
      }
    }

    // 5. 检查下拉菜单
    console.log('\n5. 检查下拉菜单...');
    if (headerUser) {
      await headerUser.click();
      await page.waitForTimeout(500);
      const dropdownMenu = await page.$('.el-dropdown-menu');
      if (dropdownMenu) {
        console.log('   ✓ 下拉菜单显示');
      } else {
        console.log('   ✗ 下拉菜单未显示');
      }
    }

    console.log('\n========== 验证完成 ==========');

  } catch (error) {
    console.error('测试出错:', error.message);
  } finally {
    await browser.close();
  }
})();
