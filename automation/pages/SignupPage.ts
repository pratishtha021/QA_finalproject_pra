import { Page } from '@playwright/test';
import { newUser } from '../test-data/user';

export class SignupPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('/login');
  }

  async signup(name: string, email: string) {
    await this.page.getByTestId('signup-name').fill(name);
    await this.page.getByTestId('signup-email').fill(email);
    await this.page.getByTestId('signup-button').click();
  }

  async fillDetails(user: typeof newUser) {
    await this.page.getByTestId('password').fill(user.password);
    await this.page.getByTestId('first_name').fill(user.firstName);
    await this.page.getByTestId('last_name').fill(user.lastName);
    await this.page.getByTestId('address').fill(user.address);
    await this.page.getByTestId('state').fill(user.state);
    await this.page.getByTestId('city').fill(user.city);
    await this.page.getByTestId('zipcode').fill(user.zipcode);
    await this.page.getByTestId('mobile_number').fill(user.mobile);
  }

  async createAccount() {
    await this.page.getByTestId('create-account').click();
  }
}