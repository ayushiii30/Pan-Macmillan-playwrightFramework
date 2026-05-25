import { test, Page } from '@playwright/test';
import { HomePage } from '../../pages/HomePage.js';
import logger from '../../utils/logger.js';

let page: Page;
let homePage: HomePage;

test.describe('Homepage Smoke Test Suite', () => {

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        homePage = new HomePage(page);
        await homePage.openHomePage();
    });
    test.afterAll(async () => {
        await page.close();

    });
    /* TC_001 Verify homepage loads successfully */

    test('TC_001: Verify homepage loads successfully',
        async () => {
            await homePage.verifyLogoVisible();
            logger.info('Verified logo is visible on homepage');
            logger.info('TC_001 Passed: Verify homepage loads successfully');
        });

    /* TC_002  Verify header page and hover behavior on all header menu items*/

    test('TC_002: Verify header page and hover behavior on all header menu items',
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
    test('TC_003: Verify top hero cards layout and behavior', async () => {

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
    test('TC_004: Verify search icon is visible and functional on header page', async () => {
        const searchText = 'Harry Potter';
        await homePage.MacMlogo.click();
        await homePage.verifySearchIconVisible();
        await homePage.clickSearchIcon();
        await homePage.searchBook(searchText);
        await homePage.verifySearchResultsPage(searchText);
        logger.info('TC_004 Passed: Verify search icon is visible and functional on header page');
    });
     /* TC_005 : Verify all homepage book row layout with heading and content */
    test('TC_005: Verify all homepage book row layout with heading and content', async () => {
        await homePage.MacMlogo.click();
    await homePage.verifyHomepageBookSections();
    logger.info('Homepage book row layout verified successfully');

});
});
/* TC_006 : Verify CTA button promotional  banner functionality on header page*/










