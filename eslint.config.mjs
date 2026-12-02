import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import playwright from 'eslint-plugin-playwright';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['node_modules/', 'playwright-report/', 'test-results/', '.features-gen/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    // Playwright's own rules: awaited calls, no fixed waits, no focused or skipped tests.
    ...playwright.configs['flat/recommended'],
    files: ['tests/**/*.ts', 'features/**/*.ts'],
  },
  {
    files: ['features/**/*.ts'],
    rules: {
      // In BDD steps, expect() runs inside Given/When/Then callbacks, which the plugin
      // does not see as test blocks. The other Playwright rules still apply to steps.
      'playwright/no-standalone-expect': 'off',
    },
  },
);
