import { test, expect, Page } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';
import { validCard, invalidCard } from '../test-data/cards';

async function login(page: Page) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(process.env.TEST_EMAIL!, process.env.TEST_PASSWORD!);
  await expect(page.getByText('Logged in as')).toBeVisible();
}

async function loginWithProduct(page: Page) {
  await login(page);
  await new CartPage(page).addFromDetails(1, 1);
  return new CheckoutPage(page);
}

test('TS_TC_CHK_001_001 guest is asked to register or login', async ({ page }) => {
  await new CartPage(page).addFromDetails(1, 1);
  await new CheckoutPage(page).proceed();

  await expect(page.getByRole('link', { name: 'Register / Login' })).toBeVisible();
});

test('TS_TC_CHK_002_001 delivery and billing address match', async ({ page }) => {
  const checkout = await loginWithProduct(page);
  await checkout.proceed();

  const delivery = page.locator('#address_delivery li:not(.address_title)');
  const billing = page.locator('#address_invoice li:not(.address_title)');
  await expect(delivery.first()).toBeVisible();
  await expect(billing).toHaveText(await delivery.allTextContents());
});

test('TS_TC_CHK_003_001 place order with valid test card', async ({ page }) => {
  const checkout = await loginWithProduct(page);
  await checkout.openPayment();
  await checkout.pay(validCard);

  await expect(page.getByTestId('order-placed')).toBeVisible();
});

test('TS_TC_CHK_004_001 blank card fields are not accepted', async ({ page }) => {
  const checkout = await loginWithProduct(page);
  await checkout.openPayment();
  await page.getByTestId('pay-button').click();

  await expect(page.getByTestId('name-on-card')).toHaveJSProperty('validity.valueMissing', true);
  await expect(page).toHaveURL(/\/payment$/);
});

test('TS_TC_CHK_005_001 invalid card is rejected', async ({ page }) => {
  test.fail(true, 'BUG_003: order is placed with invalid card details');

  const checkout = await loginWithProduct(page);
  await checkout.openPayment();
  await checkout.pay(invalidCard);
  // give the website time to move to the success page, if it is going to
  await page.waitForURL(/payment_done/, { timeout: 10000 }).catch(() => {});

  await expect(page).not.toHaveURL(/payment_done/);
});

test('TS_TC_CHK_006_001 order cannot be placed with empty cart', async ({ page }) => {
  test.fail(true, 'BUG_004: /checkout allows an order with an empty cart');

  await login(page);
  await page.goto('/view_cart');
  const removeButtons = page.locator('.cart_quantity_delete');
  for (let left = await removeButtons.count(); left > 0; left--) {
    await removeButtons.first().click();
    await expect(removeButtons).toHaveCount(left - 1);
  }
  await page.goto('/checkout');

  await expect(page.getByRole('link', { name: 'Place Order' })).toHaveCount(0);
});