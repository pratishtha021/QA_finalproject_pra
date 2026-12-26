import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async proceed() {
    await this.page.goto('/view_cart');
    await this.page.getByText('Proceed To Checkout').click();
  }

  async openPayment() {
    await this.proceed();
    await this.page.getByRole('link', { name: 'Place Order' }).click();
  }

  async pay(card: { name: string; number: string; cvc: string; month: string; year: string }) {
    await this.page.getByTestId('name-on-card').fill(card.name);
    await this.page.getByTestId('card-number').fill(card.number);
    await this.page.getByTestId('cvc').fill(card.cvc);
    await this.page.getByTestId('expiry-month').fill(card.month);
    await this.page.getByTestId('expiry-year').fill(card.year);
    await this.page.getByTestId('pay-button').click();
  }
}