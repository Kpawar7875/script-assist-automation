
import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';
import { appConfig } from './config/appConfig';


const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: '.',

  fullyParallel: true,

  forbidOnly: isCI,

  retries: isCI ? 2 : 0,

  workers: isCI ? 2 : undefined,

  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
  },

  projects: [
    {
      name: 'ui',

      testMatch: [
  '**/tests/ui/**/*.spec.ts',
  '**/tests/triage/**/*.spec.ts',
  '**/tests/second/**/*.spec.ts',
],

      use: {
        ...devices['Desktop Chrome'],
        baseURL: appConfig.baseURL,
      },
    },

    {
      name: 'api',

      testMatch: '**/api-tests/**/*.spec.ts',

      use: {
        baseURL: env.bookerBaseUrl,
      },
    },
  ],
});
