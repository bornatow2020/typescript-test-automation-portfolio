import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { settings } from './src/settings';

// playwright-bdd turns the feature files into Playwright tests in this folder.
const bddTestDir = defineBddConfig({
  features: 'features/*.feature',
  steps: 'features/steps/*.ts',
});

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // saucedemo.com marks its elements with data-test, so getByTestId() uses it.
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'ui',
      testDir: 'tests/ui',
      use: { ...devices['Desktop Chrome'], baseURL: settings.uiBaseUrl },
    },
    {
      name: 'bdd',
      testDir: bddTestDir,
      use: { ...devices['Desktop Chrome'], baseURL: settings.uiBaseUrl },
    },
    {
      name: 'api',
      testDir: 'tests/api',
      use: {
        baseURL: settings.apiBaseUrl,
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
