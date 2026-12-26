import { defineConfig } from '@playwright/test';

process.loadEnvFile(__dirname + '/.env');

export default defineConfig({
  testDir: '.',
  workers: 1,
  reporter: [['list'], ['html']],
  use: {
    baseURL: 'https://automationexercise.com',
    testIdAttribute: 'data-qa',
    screenshot: 'only-on-failure',
  },
});