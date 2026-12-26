import { defineConfig, devices } from '@playwright/test';

process.loadEnvFile(__dirname + '/.env');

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
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});