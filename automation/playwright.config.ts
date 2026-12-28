import { defineConfig, devices } from '@playwright/test';

process.loadEnvFile(__dirname + '/.env');

const browserTests = ['**/ui-tests/*.spec.ts', '**/hybrid-tests/*.spec.ts'];

export default defineConfig({
  testDir: '.',
  workers: 3,
  retries: 1,
  reporter: [['list'], ['html']],
  use: {
    baseURL: 'https://automationexercise.com',
    testIdAttribute: 'data-qa',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    // API tests need no browser, so they run only once.
    { name: 'api', testMatch: '**/api-tests/*.spec.ts' },
    { name: 'chromium', testMatch: browserTests, use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', testMatch: browserTests, use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', testMatch: browserTests, use: { ...devices['Desktop Safari'] } },
  ],
});