import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('TS_TC_LOG_002_002 login with unregistered email', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(`nouser${Date.now()}@example.com`, 'Wrong123');

  await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
});

test('TS_TC_LOG_003_001 login with blank fields', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/login/);
  await expect(page.getByTestId('login-email')).toHaveJSProperty('validity.valueMissing', true);
});

test('TS_TC_LOG_001_001 and LOG_004_001 login then logout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(process.env.TEST_EMAIL!, process.env.TEST_PASSWORD!);

  await expect(page.getByText('Logged in as')).toBeVisible();

  await page.getByRole('link', { name: 'Logout' }).click();
  await expect(page).toHaveURL(/login/);
});