import type { Locator, Page } from '@playwright/test';

/** Page object for the product list shown after a successful login. */
export class InventoryPage {
  static readonly path = '/inventory.html';

  readonly title: Locator;
  readonly items: Locator;

  constructor(page: Page) {
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
  }
}
