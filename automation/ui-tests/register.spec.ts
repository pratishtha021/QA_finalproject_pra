import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
import { newUser, newEmail } from '../test-data/user';

// Block third-party ads: they can cover the page and take over clicks.
test.beforeEach(async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|googleadservices/, (route) => route.abort());
});

test('TS_TC_REG_001_001 register with valid details', async ({ page }) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await signupPage.signup(newUser.name, newEmail());
  await signupPage.fillDetails(newUser);
  await signupPage.createAccount();
  await expect(page.getByTestId('account-created')).toBeVisible();

  // Clean up: delete the account this test created.
  await page.getByTestId('continue-button').click();
  await page.getByRole('link', { name: 'Delete Account' }).click();
  await expect(page.getByTestId('account-deleted')).toBeVisible();
});

test('TS_TC_REG_002_001 register with an already used email', async ({ page }) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await signupPage.signup(newUser.name, process.env.TEST_EMAIL!);
  await expect(page.getByText('Email Address already exist!')).toBeVisible();
});

test('TS_TC_REG_003_001 register with blank fields', async ({ page }) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await page.getByTestId('signup-button').click();
  await expect(page).toHaveURL(/\/login/);
});

test('TS_TC_REG_004_001 register with an invalid email format', async ({ page }) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await signupPage.signup(newUser.name, 'invalid-email');
  const typeMismatch = await page
    .getByTestId('signup-email')
    .evaluate((el: HTMLInputElement) => el.validity.typeMismatch);
  expect(typeMismatch).toBe(true);
});

test('TS_TC_REG_005_001 register without a password', async ({ page }) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await signupPage.signup(newUser.name, newEmail());
  await page.getByTestId('create-account').click();
  const valueMissing = await page
    .getByTestId('password')
    .evaluate((el: HTMLInputElement) => el.validity.valueMissing);
  expect(valueMissing).toBe(true);
});