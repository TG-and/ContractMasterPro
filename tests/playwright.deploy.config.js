import { defineConfig, devices } from '@playwright/test'

// 针对『已部署系统』运行 e2e：不启动 webServer，直接打 http://localhost:8080（单端口部署）
export default defineConfig({
  testDir: './e2e',
  timeout: 30000,
  retries: 0,
  workers: 1,
  fullyParallel: false,
  reporter: [['list']],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:8080',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    locale: 'zh-CN',
    timezoneId: 'Asia/Shanghai',
    actionTimeout: 10000,
    screenshot: 'only-on-failure',
    launchOptions: { args: ['--disable-dev-shm-usage', '--no-sandbox'] }
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ],
  expect: { timeout: 5000 }
})
