import { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  productNames() {
    return this.page.locator('.features_items .productinfo p');
  }

  async open() {
    await this.page.goto('/products');
  }

  async search(word: string) {
    await this.page.locator('#search_product').fill(word);
    await this.page.locator('#submit_search').click();
  }
}