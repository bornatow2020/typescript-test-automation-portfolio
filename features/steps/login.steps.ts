import { expect } from '@playwright/test';
import { settings } from '../../src/settings';
import { Given, Then, When } from './fixtures';

// Steps for login.feature. "the products page is shown" is in common.steps.ts.

Given('the login page is open', async ({ loginPage }) => {
  await loginPage.open();
});

When('the user logs in as {string}', async ({ loginPage }, username: string) => {
  await loginPage.login(username, settings.demoPassword);
});

When('the user logs in as {string} with password {string}', async ({ loginPage }, username: string, password: string) => {
  await loginPage.login(username, password);
});

Then('the error message contains {string}', async ({ loginPage }, error: string) => {
  await expect(loginPage.errorMessage).toContainText(error);
});
