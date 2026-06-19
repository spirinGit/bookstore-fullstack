import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  retries: 2,
  workers: 2,
  fullyParallel: true,
  // webServer: {
  //   command: 'npm run dev',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
  timeout: 30_000,
  expect: { timeout: 5_000 },
  //fullyParallel: false,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4000',
    actionTimeout: 0,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
