import { expect, type Page } from '@playwright/test';
import { InventoryPage } from '../../src/pages/InventoryPage';
import { settings } from '../../src/settings';
import { Given, Then } from './fixtures';

// Steps used by more than one feature. Step texts are global and Given, When and
// Then match any keyword, so every step text may be defined only once.

async function expectProductsPage(page: Page, inventoryPage: InventoryPage): Promise<void> {
  await expect(page).toHaveURL(InventoryPage.path);
  await expect(inventoryPage.title).toHaveText('Products');
}

Given('the user is logged in as {string}', async ({ page, loginPage, inventoryPage }, username: string) => {
  await loginPage.open();
  await loginPage.login(username, settings.demoPassword);
  // Wait for the products page, so that the next click is not lost in the navigation.
  await expectProductsPage(page, inventoryPage);
});

Then('the products page is shown', async ({ page, inventoryPage }) => {
  await expectProductsPage(page, inventoryPage);
});
