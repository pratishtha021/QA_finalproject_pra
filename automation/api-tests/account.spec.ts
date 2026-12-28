import { test, expect } from '../fixtures/test';
import { newUser, newEmail } from '../test-data/user';

test('AE_API_001 create a new account', async ({ accountApi }) => {
  const user = { ...newUser, email: newEmail() };
  const body = await accountApi.createAccount(user);

  expect(body.responseCode).toBe(201);
  expect(body.message).toBe('User created!');

  // Clean up
  await accountApi.deleteAccount(user.email, user.password);
});

test('AE_API_002 verify login with valid details', async ({ accountApi, account }) => {
  const body = await accountApi.verifyLogin(account.email, account.password);

  expect(body.responseCode).toBe(200);
  expect(body.message).toBe('User exists!');
});

test('AE_API_003 verify login with wrong password', async ({ accountApi, account }) => {
  const body = await accountApi.verifyLogin(account.email, 'Wrong123');

  expect(body.responseCode).toBe(404);
  expect(body.message).toBe('User not found!');
});

test('AE_API_004 verify login without email', async ({ accountApi }) => {
  const body = await accountApi.verifyLoginWithoutEmail(newUser.password);

  expect(body.responseCode).toBe(400);
  expect(body.message).toContain('parameter is missing');
});

test('AE_API_005 get account details by email', async ({ accountApi, account }) => {
  const body = await accountApi.getUserByEmail(account.email);

  expect(body.responseCode).toBe(200);
  expect(body.user.email).toBe(account.email);
  expect(body.user.name).toBe(account.name);
});

test('AE_API_006 deleted account cannot log in', async ({ accountApi, account }) => {
  const deleted = await accountApi.deleteAccount(account.email, account.password);
  expect(deleted.responseCode).toBe(200);
  expect(deleted.message).toBe('Account deleted!');

  const body = await accountApi.verifyLogin(account.email, account.password);
  expect(body.responseCode).toBe(404);
});