import { defineConfig } from '@playwright/test';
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
    open: process.env.CI ? 'never' : 'on-failure'
  }],
  ['allure-playwright']
],

  use: {
    baseURL: process.env.BASE_URL,

    headless: process.env.CI ? true : false,
    // headless: true,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',

    actionTimeout: 15000,
    navigationTimeout: 30000,

    ignoreHTTPSErrors: true,
  // viewport: process.env.CI
  //   ? { width: 1920, height: 1080 }
  //   : null,
viewport: { width: 1440, height: 900 },
    launchOptions: {
      slowMo: process.env.CI ? 0 : 2000,
      args: process.env.CI
        ? []
        : ['--start-maximized', '--incognito']
    }
  }

});