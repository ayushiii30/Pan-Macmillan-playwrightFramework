import { test, Page } from '@playwright/test';
import { HomePage } from '../../pages/HomePage.js';
import logger from '../../utils/logger.js';

let page: Page;
let homePage: HomePage;

test.describe('Homepage Smoke Test Suite', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        homePage = new HomePage(page);
        await homePage.openHomePage();
    });
   test.afterAll(async () => {
    if (page) {
        await page.close();
    }
});
    /* TC_001 Verify homepage loads successfully */

    test('TC_001: Verify homepage loads successfully @smoke @p0',
        async () => {
            await homePage.verifyLogoVisible();
            logger.info('Verified logo is visible on homepage');
            logger.info('TC_001 Passed: Verify homepage loads successfully');
        });

    /* TC_002  Verify header page and hover behavior on all header menu items*/
    test('TC_002: Verify header page and hover behavior on all header menu items @smoke @p0',
        async () => {
            await homePage.verifyHeaderMenusVisible();
            logger.info('Verified all header menu items');
            await homePage.hoverOnMenu(homePage.booksMenu);
            await homePage.verifyPointerCursor(homePage.booksMenu);
            logger.info('Verified Books menu hover behavior');
            await homePage.hoverOnMenu(homePage.authorsMenu);
            await homePage.verifyPointerCursor(homePage.authorsMenu);
            logger.info('Verified Authors menu hover behavior');
            await homePage.hoverOnMenu(homePage.articlesMenu);
            await homePage.verifyPointerCursor(homePage.articlesMenu);
            logger.info('Verified Articles menu hover behavior');
            await homePage.hoverOnMenu(homePage.aboutUsMenu);
            await homePage.verifyPointerCursor(homePage.aboutUsMenu);
            logger.info('Verified About Us menu hover behavior');
            await page.mouse.move(0, 10);
            logger.info('TC_002 Passed: Verify header page and hover behavior on all header menu items');
        });

    /* TC_003 : Verify top hero cards layout and behavior */
    test('TC_003: Verify top hero cards layout and behavior @smoke @p0 ', async () => {

        await homePage.verifyHeroCardsCount();
        logger.info('Verified hero cards count');
        await homePage.verifyHeroCardImagesVisible();
        logger.info('Verified hero card images visibility');
        await homePage.verifyHeroCardTitlesVisible();
        logger.info('Verified hero card titles visibility');
        const heroCardTitle = await homePage.getHeroCardTitle(0);
        logger.info(`Captured hero card title: ${heroCardTitle}`);
        await homePage.clickHeroCard(0);
        logger.info(`Clicked hero card: ${heroCardTitle}`);
        await homePage.verifyHeroCardNavigation(heroCardTitle!);
        logger.info('Verified successful hero card navigation');
        logger.info('TC_003 Passed: Verify top hero cards layout and behavior');
    });
    /* TC_004 : Verify search icon is visible and functional on header page */
    test('TC_004: Verify search icon is visible and functional on header page @smoke @p0', async () => {
        const searchText = 'Harry Potter';
        await homePage.returnToHomepage();
        await homePage.verifySearchIconVisible();
        await homePage.clickSearchIcon();
        await homePage.searchBook(searchText);
        await homePage.verifySearchResultsPage(searchText);
        logger.info('TC_004 Passed: Verify search icon is visible and functional on header page');
    });
    /* TC_005 : Verify all homepage book row layout with heading and content */
    test('TC_005: Verify all homepage book row layout with heading and content @regression @p1', async () => {
        await homePage.returnToHomepage();
        await homePage.verifyHomepageBookSections();
        logger.info('Homepage book row layout verified successfully');
        logger.info('TC_005 Passed: Verify all homepage book row layout with heading and content');
    });

    /* TC_006 : Verify CTA button promotional banner functionality on header page */
    test('TC_006: Verify CTA button promotional banner functionality on header page @regression @p1', async () => {
        await homePage.scrollToPromotionalBanner();
        logger.info('Scrolled to promotional banner');
        await homePage.verifyPromotionalBannerCtaVisible();
        await homePage.verifyPromotionalBannerCtaEnabled();
        const bannerLabel = await homePage.getPromotionalBannerCtaLabel();
        await homePage.verifyPromotionalBannerCtaLabelOnHomepage(bannerLabel);
        const bannerHref = await homePage.getPromotionalBannerCtaHref();
        await homePage.clickPromotionalBannerCta();
        logger.info(`Clicked promotional banner CTA "${bannerLabel}" navigating to: ${bannerHref}`);
        await homePage.verifyPromotionalBannerNavigation(bannerHref, bannerLabel);
        logger.info('TC_006 Passed: Verify CTA button promotional banner functionality on header page');
    });
    /* TC_007 : Verify all book cards are clickable and navigate correctly */
    test('TC_007: Verify all book cards are clickable and navigate correctly @regression @p1', async () => {
        await homePage.returnToHomepage();
        await homePage.verifyBookRowsVisible();
        logger.info('TC_007 Passed: Verify all book cards are clickable and navigate correctly');
    });

    /* TC_008 : Verify editorial section layout with mixed card sizes */
    test('TC_008: Verify editorial section layout with mixed card sizes are clickable and navigate correctly @regression @p1', async () => {

        await homePage.returnToHomepage();
        await homePage.scrollToEditorialSection();
        await homePage.verifyEditorialSectionLayout();
        await homePage.verifyEditorialCardsNavigation();
        logger.info('TC_008 Passed: Verify editorial section layout with mixed card sizes');
    });

    /* TC_009 : Verify both feature cards are clickable and navigate correctly */
    test('TC_009: Verify both feature cards are clickable and navigate correctly @regression @p1', async () => {

        await homePage.returnToHomepage();
        await homePage.scrollToBottomFeatureSection();
        await homePage.verifyBottomFeatureCardsVisible();
        await homePage.verifyBottomFeatureCardsNavigation();
        logger.info('TC_009 Passed: Verify both feature cards are clickable and navigate correctly');
    });
    /* TC_010 : Verify newsletter signup section functionality */
    test('TC_010: Verify newsletter signup section functionality @smoke @p0', async () => {
        await homePage.returnToHomepage();
        await homePage.scrollToNewsletterSection();
        await homePage.verifyNewsletterSectionVisible();
        await homePage.subscribeToNewsletter(`ayushiiagrawal04@gmail.com`);
        await homePage.verifyNewsletterSubscriptionSuccess();
    });
test('TC_011 Verify validation message for empty email submission @regression @p1', async () => {

    await homePage.scrollToNewsletterSection();
    await homePage.submitNewsletterWithoutEmail();
    await homePage.verifyEmailRequiredValidation();
});
test('TC_012 Verify validation message for invalid email @regression @p1', async () => {

    await homePage.scrollToNewsletterSection();
    await homePage.submitInvalidNewsletterEmail();
    await homePage.verifyInvalidEmailValidation();
});
test('TC_013 Verify submission without consent @regression @p1', async () => {

    await homePage.scrollToNewsletterSection();
    await homePage.submitWithoutConsent(`ayushiiagrawal04@gmail.com`);
    await homePage.verifyConsentValidation();
});
});




















