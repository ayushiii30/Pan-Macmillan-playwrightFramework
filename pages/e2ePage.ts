import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import logger from '../utils/logger.js';

type LinkTarget = 'same-tab' | 'new-tab';

export class E2EPage extends BasePage {
  readonly header: Locator;
  readonly logo: Locator;
  readonly booksMenu: Locator;
  readonly articlesMenu: Locator;
  readonly homepageBookCards: Locator;
  readonly bookDetailsHeading: Locator;
  readonly buyDropdownButton: Locator;
  readonly buyDropdownPanel: Locator;

  readonly formatDropdownButton: Locator;

  constructor(page: Page) {
    super(page);

    this.header = page.locator('header');
    this.logo = page.locator('img.header-logo');
    this.booksMenu = page.getByRole('link', { name: 'Books', exact: true });
    this.articlesMenu = page.getByRole('link', { name: 'Articles', exact: true });

    this.homepageBookCards = page.locator('[data-component="isbn-list"] ul li a');

    this.bookDetailsHeading = page.getByRole('heading', { level: 1 }).first();

    this.buyDropdownButton = page
      .getByRole('button', { name: /buy the book|pre[-\s]?order now/i })
      .first();

   
    this.buyDropdownPanel = this.buyDropdownButton.locator('xpath=ancestor::*[self::div or self::section][1]');

    
    this.formatDropdownButton = page
      .getByRole('button', { name: /format|hardback|paperback|ebook|e-book|audiobook/i })
      .first();
  }
  async openHomePage() {
    await this.navigate('https://www.panmacmillan.com/');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.homepageBookCards.first()).toBeVisible();
  }
  async clickAnyHomepageBookCard(index = 0) {
    await expect(this.homepageBookCards.nth(index)).toBeVisible();
    const href = (await this.homepageBookCards.nth(index).getAttribute('href')) ?? '';
    logger.info(`Clicking homepage book card ${index} href=${href}`);
    await Promise.all([
      this.homepageBookCards.nth(index).click(),
    ]);
    await expect(this.bookDetailsHeading).toBeVisible();
  }

  async getBookTitleOnDetailsPage() {
    const title = (await this.bookDetailsHeading.textContent())?.trim() ?? '';
    expect(title).toBeTruthy();
    return title;
  }

  async openBuyDropdown() {
    await expect(this.buyDropdownButton).toBeVisible();
    await this.buyDropdownButton.click();
  }
 purchasePlatformLink(platformName: string) {
  return this.page.locator(
    `[role="menuitem"]`,
    { hasText: platformName }
  ).first();
}

  async expectPurchasePlatformsVisible(platformNames: string[]) {
    for (const platform of platformNames) {
      await expect(this.purchasePlatformLink(platform)).toBeVisible();
    }
  }
  async clickPurchasePlatform(platformName: string, target: LinkTarget = 'new-tab') {
    const link = this.purchasePlatformLink(platformName);
    await expect(link).toBeVisible();
    await expect(link).toBeEnabled();

    if (target === 'same-tab') {
      await Promise.all([this.page.waitForLoadState('domcontentloaded'), link.click()]);
      return { newPage: null as Page | null };
    }
    const context = this.page.context();
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      link.click(),
    ]);
    await newPage.waitForLoadState('domcontentloaded');
    return { newPage };
  }
  async openBooksMegaMenu() {
    await this.booksMenu.hover();
     await this.booksMenu.scrollIntoViewIfNeeded();
    await expect(this.page.getByText(/fiction|non fiction|children|young adult|audiobooks/i).first()).toBeVisible();
  }

  async openArticlesMegaMenu() {
     await this.booksMenu.scrollIntoViewIfNeeded();
    await this.articlesMenu.hover();
    await expect(this.page.getByText(/explore articles by genre|latest|don'?t miss/i).first()).toBeVisible();
  }

  async clickHeaderDropdownLinkByText(linkText: string) {
    const link = this.page.getByRole('link', { name: new RegExp(linkText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') }).first();
    await expect(link).toBeVisible();
    const href = (await link.getAttribute('href')) ?? '';
    logger.info(`Clicking header dropdown link "${linkText}" href=${href}`);
    await Promise.all([ link.click()]);
  }

//  async clickFirstBookFromCategoryListing() {
//   const firstBook = this.page.locator('a[data-isbn]').first();
//   await expect(firstBook).toBeVisible();
//   await Promise.all([
//     firstBook.click()
//   ]);
//   await expect(this.bookDetailsHeading).toBeVisible();
// }
async clickFirstBookFromCategoryListing() {
  const firstBook = this.page.locator('a[data-isbn]').first();
  await expect(firstBook).toBeVisible();
  await firstBook.click({ force: true });
  await expect(this.bookDetailsHeading).toBeVisible();
}
  async openFormatDropdown() {
    await expect(this.formatDropdownButton).toBeVisible();
    await this.formatDropdownButton.click();
  }

// formatOption(optionName: string) {
//   return this.page.locator('a[role="menuitem"]', {
//     hasText: new RegExp(optionName, 'i')
//   });
// }
formatOption(optionName: string) {
  return this.formatDropdownButton
    .locator('..')
    .locator('a[role="menuitem"]')
    .filter({ hasText: new RegExp(optionName, 'i') });
}
async expectFormatOptionsVisible(formatOptions: string[]) {
  await expect(this.formatDropdownButton).toBeVisible();
    await this.formatDropdownButton.click();
  for (const opt of formatOptions) {
    const locator = this.formatOption(opt);
    await expect(locator).toBeVisible();
  }
}

 async selectFormat(optionName: string) {
  const opt = this.formatOption(optionName);
  await expect(opt).toBeVisible();
  await opt.click();
  await expect(this.bookDetailsHeading).toBeVisible();
}

  async clickArticleByTitle(title: string) {
    const link = this.page.getByRole('link', { name: new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') }).first();
    await expect(link).toBeVisible();
    await Promise.all( [link.click()]);
    // Article pages should have an h1
    await expect(this.page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  }
}