import { APIRequestContext } from '@playwright/test';
import { newUser } from '../test-data/user';

export type Account = typeof newUser & { email: string };

export class AccountApi {
  constructor(private request: APIRequestContext) {}

  async createAccount(user: Account) {
    const response = await this.request.post('/api/createAccount', {
      form: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: 'Mrs',
        birth_date: '1',
        birth_month: '1',
        birth_year: '2000',
        firstname: user.firstName,
        lastname: user.lastName,
        company: 'QA',
        address1: user.address,
        address2: '',
        country: 'India',
        zipcode: user.zipcode,
        state: user.state,
        city: user.city,
        mobile_number: user.mobile,
      },
    });
    return response.json();
  }

  async verifyLogin(email: string, password: string) {
    const response = await this.request.post('/api/verifyLogin', { form: { email, password } });
    return response.json();
  }

  async verifyLoginWithoutEmail(password: string) {
    const response = await this.request.post('/api/verifyLogin', { form: { password } });
    return response.json();
  }

  async getUserByEmail(email: string) {
    const response = await this.request.get('/api/getUserDetailByEmail', { params: { email } });
    return response.json();
  }

  async deleteAccount(email: string, password: string) {
    const response = await this.request.delete('/api/deleteAccount', { form: { email, password } });
    return response.json();
  }
}