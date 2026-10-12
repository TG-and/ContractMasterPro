const { chromium } = require('playwright')

;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage()
  try {
    await p.goto('http://localhost:3005/login', { waitUntil: 'domcontentloaded' })
    await p.waitForTimeout(1500)

    // 登录
    await p.fill('input[type="text"], input[placeholder*="用户"]', 'admin')
    await p.fill('input[type="password"]', 'admin123')
    await p.click('button:has-text("登 录"), button[type="submit"]')
    await p.waitForTimeout(4000)
    console.log('URL after login:', p.url())

    for (const sel of [
      '[data-testid="language-switcher"]',
      '.language-switcher',
      '.lang-name',
      '.sidebar-menu',
      '[data-testid^="language-option-"]'
    ]) {
      console.log(sel, '=> count', await p.locator(sel).count())
    }
    console.log('html lang =', await p.getAttribute('html', 'lang'))

    // 列出页面上所有 data-testid
    const tids = await p.evaluate(() =>
      Array.from(document.querySelectorAll('[data-testid]')).map(
        (e) => e.getAttribute('data-testid') + ' <' + e.tagName.toLowerCase() + '>'
      )
    )
    console.log('现有 data-testid:', JSON.stringify(tids.slice(0, 30)))

    // 尝试点击切换器
    try {
      await p.click('[data-testid="language-switcher"]', { timeout: 6000 })
      console.log('✅ click [data-testid=language-switcher] 成功')
    } catch (e) {
      console.log('❌ click testid 失败:', String(e.message).split('\n')[0])
      try {
        await p.click('.language-switcher', { timeout: 6000 })
        console.log('✅ click .language-switcher 成功')
      } catch (e2) {
        console.log('❌ click .language-switcher 也失败:', String(e2.message).split('\n')[0])
      }
    }

    await p.waitForTimeout(1000)
    console.log('下拉项 .el-dropdown-menu__item =', await p.locator('.el-dropdown-menu__item').count())
    const opts = await p.evaluate(() =>
      Array.from(document.querySelectorAll('[data-testid^="language-option-"]')).map((e) => ({
        tid: e.getAttribute('data-testid'),
        text: (e.textContent || '').trim().slice(0, 20),
        visible: !!(e.offsetWidth || e.offsetHeight)
      }))
    )
    console.log('语言选项:', JSON.stringify(opts))
  } catch (e) {
    console.log('FATAL:', String(e.message).split('\n')[0])
  }
  await b.close()
})()
