import { test, expect, Page } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

async function searchFor(page: Page, word: string) {
  const products = new ProductsPage(page);
  await products.open();
  await products.search(word);
  await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
  return products;
}

test('TS_TC_SRC_001_001 search by a valid word', async ({ page }) => {
  const products = await searchFor(page, 'sleeveless');
  await expect(products.productNames().first()).toBeVisible();
});

test('TS_TC_SRC_002_001 search in capital letters', async ({ page }) => {
  let products = await searchFor(page, 'sleeveless');
  const smallResult = await products.productNames().allTextContents();

  products = await searchFor(page, 'SLEEVELESS');
  await expect(products.productNames()).toHaveText(smallResult);
});

test('TS_TC_SRC_003_001 search a word that does not exist', async ({ page }) => {
  const products = await searchFor(page, 'zzzzqqqq');
  await expect(products.productNames()).toHaveCount(0);
});

test('TS_TC_SRC_004_001 search with empty box', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.open();
  await products.search('');
  await expect(products.productNames().first()).toBeVisible();
});