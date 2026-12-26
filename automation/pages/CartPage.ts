import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async addFromDetails(id: number, quantity: number) {
    await this.page.goto(`/product_details/${id}`);
    await this.page.locator('#quantity').fill(String(quantity));
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(this.page.getByText('Added!')).toBeVisible();
  }

  async open() {
    await this.page.goto('/view_cart');
  }

  row(id: number) {
    return this.page.locator(`#product-${id}`);
  }

  async remove(id: number) {
    await this.row(id).locator('.cart_quantity_delete').click();
  }
}