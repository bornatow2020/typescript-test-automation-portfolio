/**
 * Settings shared by all tests. Each value can be overridden with an environment
 * variable, e.g. to point the suite at a local copy of the demo apps.
 */
export const settings = {
  /** Base URL of the web app under test (Sauce Labs demo shop). */
  uiBaseUrl: process.env.UI_BASE_URL || 'https://www.saucedemo.com',
  /** Base URL of the REST API under test (restful-booker). */
  apiBaseUrl: process.env.API_BASE_URL || 'https://restful-booker.herokuapp.com',
  // Public demo credentials from the restful-booker documentation.
  bookerUsername: process.env.BOOKER_USERNAME || 'admin',
  bookerPassword: process.env.BOOKER_PASSWORD || 'password123',
  /** Public demo password, shown on the saucedemo.com login page. */
  demoPassword: 'secret_sauce',
};
