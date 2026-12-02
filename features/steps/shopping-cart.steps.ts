import { expect } from '@playwright/test';
import { CartPage } from '../../src/pages/CartPage';
import { Given, Then, When } from './fixtures';

// Steps for shopping-cart.feature. A Cucumber {string} never contains a quote,
// so the one- and two-product steps cannot match each other's text.

Given('the user has added {string} to the cart', async ({ cartPage }, product: string) => {
  await cartPage.addProduct(product);
});

Given('the user has added {string} and {string} to the cart', async ({ cartPage }, first: string, second: string) => {
  await cartPage.addProduct(first);
  await cartPage.addProduct(second);
});

When('the user adds {string} to the cart', async ({ cartPage }, product: string) => {
  await cartPage.addProduct(product);
});

When('the user removes {string} from the cart', async ({ cartPage }, product: string) => {
  await cartPage.removeProduct(product);
});

// Used both as "Given" and as "When" in the feature; one definition matches both.
When('the user opens the cart', async ({ cartPage }) => {
  await cartPage.open();
});

When('the user continues shopping', async ({ cartPage }) => {
  await cartPage.continueShopping();
});

When('the user proceeds to checkout', async ({ cartPage }) => {
  await cartPage.checkout();
});

Then('the cart count shows {int}', async ({ cartPage }, count: number) => {
  await expect(cartPage.badge).toHaveText(String(count));
});

Then('the cart count is not shown', async ({ cartPage }) => {
  await expect(cartPage.badge).toHaveCount(0);
});

Then('the cart contains {string} with price {string} and quantity {int}', async ({ cartPage }, product: string, price: string, quantity: number) => {
  await expect(cartPage.row(product)).toHaveCount(1);
  await expect(cartPage.priceOf(product)).toHaveText(price);
  await expect(cartPage.quantityOf(product)).toHaveText(String(quantity));
});

Then('the cart contains only {string}', async ({ cartPage }, product: string) => {
  await expect(cartPage.rows).toHaveCount(1);
  await expect(cartPage.row(product)).toHaveCount(1);
});

Then('the checkout information page is shown', async ({ page, cartPage }) => {
  await expect(page).toHaveURL(CartPage.checkoutPath);
  await expect(cartPage.title).toHaveText('Checkout: Your Information');
});
