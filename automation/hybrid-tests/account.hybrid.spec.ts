import { test, expect } from '../fixtures/test';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { newUser, newEmail } from '../test-data/user';

// Block third-party ads: they can cover the page and take over clicks.
test.beforeEach(async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|googleadservices/, (route) => route.abort());
});

test('HYB_001 account made by API can log in and be deleted on the website', async ({ page, account, accountApi }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(account.email, account.password);
  await expect(page.getByText(`Logged in as ${account.name}`)).toBeVisible();

  await page.getByRole('link', { name: 'Delete Account' }).click();
  await expect(page.getByTestId('account-deleted')).toBeVisible();

  const body = await accountApi.verifyLogin(account.email, account.password);
  expect(body.responseCode).toBe(404);
});

test('HYB_002 account made on the website is found by API', async ({ page, accountApi }) => {
  const email = newEmail();
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await signupPage.signup(newUser.name, email);
  await signupPage.fillDetails(newUser);
  await signupPage.createAccount();
  await expect(page.getByTestId('account-created')).toBeVisible();

  const body = await accountApi.getUserByEmail(email);
  expect(body.responseCode).toBe(200);
  expect(body.user.name).toBe(newUser.name);

  // Clean up
  await accountApi.deleteAccount(email, newUser.password);
});