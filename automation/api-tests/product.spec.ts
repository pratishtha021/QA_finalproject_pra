import { test, expect } from '@playwright/test';
import { ProductApi } from '../services/ProductApi';

test('AE_API_007 get all products', async ({ request }) => {
  const body = await new ProductApi(request).getAll();

  expect(body.responseCode).toBe(200);
  expect(body.products.length).toBeGreaterThan(0);
  expect(body.products[0]).toHaveProperty('name');
  expect(body.products[0]).toHaveProperty('price');
});

test('AE_API_008 search a product', async ({ request }) => {
  const body = await new ProductApi(request).search('top');

  expect(body.responseCode).toBe(200);
  expect(body.products.length).toBeGreaterThan(0);
});

test('AE_API_009 search without the search word', async ({ request }) => {
  const body = await new ProductApi(request).searchWithoutWord();

  expect(body.responseCode).toBe(400);
  expect(body.message).toContain('search_product parameter is missing');
});

test('AE_API_010 wrong method on product list', async ({ request }) => {
  const body = await new ProductApi(request).postToProductList();

  expect(body.responseCode).toBe(405);
  expect(body.message).toContain('not supported');
});