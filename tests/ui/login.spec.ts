import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../src/pages/InventoryPage';
import { LoginPage } from '../../src/pages/LoginPage';
import { settings } from '../../src/settings';

// The demo users and the password are public: saucedemo.com shows them on its login page.
test.describe('Login', { tag: '@ui' }, () => {
  test('standard user can log in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', settings.demoPassword);

    const inventory = new InventoryPage(page);
    await expect(page).toHaveURL(InventoryPage.path);
    await expect(inventory.title).toHaveText('Products');
    await expect(inventory.items.first()).toBeVisible();
  });

  const errorCases = [
    { name: 'locked-out user', username: 'locked_out_user', password: settings.demoPassword, error: 'locked out' },
    { name: 'wrong password', username: 'standard_user', password: 'wrong_password', error: 'do not match' },
    { name: 'empty username', username: '', password: settings.demoPassword, error: 'Username is required' },
  ];

  for (const { name, username, password, error } of errorCases) {
    test(`login shows an error: ${name}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.open();
      await loginPage.login(username, password);

      await expect(loginPage.errorMessage).toContainText(error);
    });
  }
});
