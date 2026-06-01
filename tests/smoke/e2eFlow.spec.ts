import { test, Page, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage.js';
import { E2EPage } from '../../pages/e2ePage.js';
import logger from '../../utils/logger.js';
let page: Page;
let homePage: HomePage;
let e2ePage: E2EPage;

test.describe('e2e flow Smoke Test Suite', () => {

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        homePage = new HomePage(page);
        e2ePage = new E2EPage(page);
        await homePage.openHomePage();
    });
   test.afterAll(async () => {
    if (page) {
        await page.close();
    }
});
   
  test('TC_E2E_001: Verify Buy Now dropdown platforms open external site @smoke @p0', async () => {
    await e2ePage.clickAnyHomepageBookCard(0);
    const bookTitle = await e2ePage.getBookTitleOnDetailsPage();
    await e2ePage.openBuyDropdown();
    const platforms = [
      'Amazon',
      "Blackwell's",
      'bookshop.org',
      'foyles',
      'TGJones',
      'waterstones',
      'wordery',
    ];
    await e2ePage.expectPurchasePlatformsVisible(platforms);
    for (const platform of platforms) {
      const { newPage } = await e2ePage.clickPurchasePlatform(platform, 'new-tab');
      if (!newPage) continue;
      const url = newPage.url();
      logger.info(`Platform "${platform}" opened: ${url}`);
      expect(url).toMatch(/^https?:\/\//);
      expect(url).not.toMatch(/panmacmillan\.com/i);
      const pageTitle = (await newPage.title()) ?? '';
      logger.info(`External page title for "${platform}": ${pageTitle}`);
      await newPage.close();
    }
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: new RegExp(bookTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'),
      })
    ).toBeVisible();
  });

  test('TC_E2E_002: Verify user can view/select format options @regression @p1', async () => {
    await homePage.returnToHomepage();
    await e2ePage.clickAnyHomepageBookCard(0);
    await e2ePage.openFormatDropdown();
    const formatOptions = ['Ebook', 'Audiobook'];
    await e2ePage.expectFormatOptionsVisible(formatOptions);
    await e2ePage.selectFormat('Ebook');
  });

  test('TC_E2E_003: Navigate to Fiction category via Books dropdown @smoke @p0', async () => {
    await homePage.returnToHomepage();
    await e2ePage.openBooksMegaMenu();
    const fictionCategories = [
      'Classics',
      'Crime and Thriller',
      'Historical Fiction',
      'Literary Fiction',
      'Poetry',
      'Romance',
      'Science Fiction and Fantasy',
    ];
    await e2ePage.clickHeaderDropdownLinkByText(fictionCategories[0]);
    await e2ePage.clickFirstBookFromCategoryListing();
  });

  test('TC_E2E_004: Navigate to Non fiction category via Books dropdown @regression @p1', async () => {
    await homePage.returnToHomepage();
    await e2ePage.openBooksMegaMenu();

    const nonFictionCategories = [
      'Biography',
      'Business',
      'History and Politics',
      'Science and Nature',
      'True Crime',
      'Wellbeing and Self-help',
    ];

    await e2ePage.clickHeaderDropdownLinkByText(nonFictionCategories[0]);
    await e2ePage.clickFirstBookFromCategoryListing();
  });

  test('TC_E2E_005: Navigate to Children category via Books dropdown @regression @p1', async () => {
    await homePage.returnToHomepage();
    await e2ePage.openBooksMegaMenu();

    const childrenCategories = [
      'Books for Babies and Toddlers',
      'Books for Ages 3 to 5',
      'Books for Ages 6-8',
      'Books for Ages 9-12',
      "Children's Classics",
      "Children's Poems",
    ];

    await e2ePage.clickHeaderDropdownLinkByText(childrenCategories[0]);
    await e2ePage.clickFirstBookFromCategoryListing();
  });

  test('TC_E2E_006: Navigate to Young Adult category via Books dropdown @regression @p1', async () => {
    await homePage.returnToHomepage();
    await e2ePage.openBooksMegaMenu();

    const yaCategories = [
      'Dystopian',
      'Friendship',
      'Love and Romance',
      'Science Fiction & Fantasy',
      'Modern Fiction',
    ];

    await e2ePage.clickHeaderDropdownLinkByText(yaCategories[0]);
    await e2ePage.clickFirstBookFromCategoryListing();
  });

  test('TC_E2E_007: Navigate to Audiobooks category via Books dropdown @regression @p1', async () => {
    await homePage.returnToHomepage();
    await e2ePage.openBooksMegaMenu();

    const audiobookCategories = [
      'Fiction Audiobooks',
      'Non-fiction Audiobooks',
      "Children's Audiobooks",
    ];

    await e2ePage.clickHeaderDropdownLinkByText(audiobookCategories[0]);
    await e2ePage.clickFirstBookFromCategoryListing();
  });

  test('TC_E2E_008: Navigate to Explore articles by genre via Articles dropdown @regression @p1', async () => {
    await homePage.returnToHomepage();
    await e2ePage.openArticlesMegaMenu();

    await e2ePage.clickHeaderDropdownLinkByText('Crime & Thriller');

    const firstArticle = page.locator('main a').first();
    await expect(firstArticle).toBeVisible();
    await Promise.all([page.waitForLoadState('domcontentloaded'), firstArticle.click()]);
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  });

test('TC_E2E_009: Navigate to Latest article from Articles menu @regression @p1', async () => {
  await homePage.returnToHomepage();
  await e2ePage.openArticlesMegaMenu();
  const latestSection = page.locator('#latest-articles');
  await expect(latestSection).toBeVisible();
  const firstArticle = latestSection.locator('a').first();
  await expect(firstArticle).toBeVisible();
  await firstArticle.click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
  test('TC_E2E_010: Navigate to Don’t Miss via Articles dropdown @regression @p1', async () => {
    await homePage.returnToHomepage();
    await e2ePage.openArticlesMegaMenu();
    await e2ePage.clickHeaderDropdownLinkByText('Picador Collection');
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  });
});

































