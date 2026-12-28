import { test as base, expect } from '@playwright/test';
import { AccountApi, Account } from '../services/AccountApi';
import { newUser, newEmail } from '../test-data/user';

type Fixtures = {
  accountApi: AccountApi;
  account: Account;
};

export const test = base.extend<Fixtures>({
  accountApi: async ({ request }, use) => {
    await use(new AccountApi(request));
  },

  // A new account for one test: created before it, deleted after it.
  account: async ({ accountApi }, use) => {
    const user = { ...newUser, email: newEmail() };
    const body = await accountApi.createAccount(user);
    expect(body.responseCode).toBe(201);

    await use(user);

    await accountApi.deleteAccount(user.email, user.password);
  },
});

export { expect };