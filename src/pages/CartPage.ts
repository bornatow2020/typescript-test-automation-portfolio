import type { Locator, Page } from '@playwright/test';

/**
 * Page object for the shopping cart and the cart actions shared with the products page.
 * Product rows share the same markup on the products page and on the cart page,
 * so the add and remove actions work on both.
 */
export class CartPage {
  static readonly path = '/cart.html';
  static readonly checkoutPath = '/checkout-step-one.html';

  readonly cartLink: Locator;
  readonly badge: Locator;
  readonly rows: Locator;
  readonly continueButton: Locator;
  readonly checkoutButton: Locator;
  readonly title: Locator;

  constructor(private readonly page: Page) {
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.badge = page.getByTestId('shopping-cart-badge');
    this.rows = page.getByTestId('inventory-item');
    this.continueButton = page.getByRole('button', { name: 'Continue Shopping', exact: true });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout', exact: true });
    this.title = page.getByTestId('title');
  }

  /** Row of one product, found by its exact name. */
  row(product: string): Locator {
    const name = this.page.getByTestId('inventory-item-name').getByText(product, { exact: true });
    return this.rows.filter({ has: name });
  }

  priceOf(product: string): Locator {
    return this.row(product).getByTestId('inventory-item-price');
  }

  quantityOf(product: string): Locator {
    return this.row(product).getByTestId('item-quantity');
  }

  async addProduct(product: string): Promise<void> {
    await this.row(product).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProduct(product: string): Promise<void> {
    await this.row(product).getByRole('button', { name: 'Remove' }).click();
  }

  /** Opens the cart and waits for it, so the next action does not race the navigation. */
  async open(): Promise<void> {
    await this.cartLink.click();
    await this.page.waitForURL(CartPage.path);
  }

  async continueShopping(): Promise<void> {
    await this.continueButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
