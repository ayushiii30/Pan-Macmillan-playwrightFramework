import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({
  path: `.env.${process.env.ENV || 'qa'}`
});

export default defineConfig({

  testDir: './tests',

  timeout: 60 * 1000,

  expect: {
    timeout: 10000
  },

  fullyParallel: false,

  retries: 0,

  workers: 1,

  reporter: [
    ['html', {
        open: 'always'
    }],
  ],

  use: {

    baseURL: process.env.BASE_URL,

    headless: false,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',

    actionTimeout: 15000,

    navigationTimeout: 30000,

    ignoreHTTPSErrors: true,

    viewport: null,

     launchOptions: {
          slowMo: 2000,
          args: [
            '--start-maximized',
            '--incognito'
  ]
        }

  }

});