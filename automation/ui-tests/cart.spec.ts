import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';

test('TS_TC_CRT_001_001 add two products', async ({ page }) => {
  const cart = new CartPage(page);
  await page.goto('/products');
  await page.locator('.productinfo a[data-product-id="1"]').click();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await page.locator('.productinfo a[data-product-id="2"]').click();
  await expect(page.getByText('Added!')).toBeVisible();
  await cart.open();

  await expect(cart.row(1)).toBeVisible();
  await expect(cart.row(2)).toBeVisible();
});

test('TS_TC_CRT_002_001 add a product with quantity 4', async ({ page }) => {
  const cart = new CartPage(page);
  await cart.addFromDetails(1, 4);
  await cart.open();

  const priceText = await cart.row(1).locator('.cart_price p').innerText();
  const price = Number(priceText.replace('Rs. ', ''));

  await expect(cart.row(1).locator('.cart_quantity button')).toHaveText('4');
  await expect(cart.row(1).locator('.cart_total_price')).toHaveText(`Rs. ${price * 4}`);
});

test('TS_TC_CRT_003_001 quantity 0 is not accepted', async ({ page }) => {
  test.fail(true, 'BUG_001: cart accepts quantity 0');

  const cart = new CartPage(page);
  await cart.addFromDetails(1, 0);
  await cart.open();

  await expect(cart.row(1)).toHaveCount(0);
});

test('TS_TC_CRT_003_002 negative quantity is not accepted', async ({ page }) => {
  test.fail(true, 'BUG_002: cart accepts negative quantity');

  const cart = new CartPage(page);
  await cart.addFromDetails(1, -1);
  await cart.open();

  await expect(cart.row(1)).toHaveCount(0);
});

test('TS_TC_CRT_004_001 remove one product', async ({ page }) => {
  const cart = new CartPage(page);
  await cart.addFromDetails(1, 1);
  await cart.open();
  await cart.remove(1);

  await expect(cart.row(1)).toHaveCount(0);
});

test('TS_TC_CRT_005_001 cart items remain after login', async ({ page }) => {
  const cart = new CartPage(page);
  await cart.addFromDetails(1, 1);

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(process.env.TEST_EMAIL!, process.env.TEST_PASSWORD!);
  await expect(page.getByText('Logged in as')).toBeVisible();
  await cart.open();

  await expect(cart.row(1)).toBeVisible();
});