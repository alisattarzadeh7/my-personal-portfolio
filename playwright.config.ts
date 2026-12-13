import { defineConfig } from '@playwright/test'
const port = Number(process.env.PORTFOLIO_TEST_PORT ?? 4322)
const baseURL = 'http://127.0.0.1:' + port
export default defineConfig({
  testDir: 'tests/browser',
  use: { baseURL, channel: process.env.PW_BROWSER || 'chrome', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port ' + port,
    url: baseURL,
    reuseExistingServer: true,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 950 } } },
    {
      name: 'mobile',
      use: {
        viewport: { width: 360, height: 800 },
        isMobile: true,
        hasTouch: true,
        reducedMotion: 'reduce',
      },
    },
  ],
})
