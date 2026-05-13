import { defineConfig } from '@playwright/test';
import { testConfig } from './src/config/environment';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 30_000,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }]
  ],
  use: {
    baseURL: testConfig.baseURL,
    extraHTTPHeaders: testConfig.defaultHeaders,
    trace: 'retain-on-failure'
  },
  projects: [
    {
      name: 'api'
    }
  ]
});
