import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage.js';
import logger from '../utils/logger.js';
import { title } from 'process';
export class HomePage extends BasePage {
    readonly MacMlogo: Locator;
    readonly booksMenu: Locator;
    readonly authorsMenu: Locator;
    readonly articlesMenu: Locator;
    readonly aboutUsMenu: Locator;
    readonly heroCards: Locator;
    readonly heroSection: Locator;
    readonly heroCardImages: Locator;
    readonly heroCardTitles: Locator;
    readonly searchIcon: Locator;
    readonly searchInput: Locator;
    readonly searchText: Locator;
    readonly searchResults: Locator;
    homepageBookSections = this.page.locator('section');
    sectionHeadings = this.page.locator(
        '[data-component="isbn-list"] h2'
    );
    bookCardsHomepage = this.page.locator(
        '[data-component="isbn-list"] ul li'
    );
    bookImages = this.page.locator(
        '[data-component="isbn-list"] img'
    );
    bookTitles = this.page.locator(
        '[data-component="isbn-list"] h3'
    );
    authorNames = this.page.locator(
        '[data-component="isbn-list"] p'
    );
    clickableBookLinks = this.bookCardsHomepage.locator('a');
    bookCardsSearchPage = this.page.locator('.js-search-block ul li');

    searchHeading = (searchText: string) =>
        this.page.locator(`text= Your search for '${searchText}'`);

    searchResultsContainer = this.page.locator('.js-search-results');

    constructor(page: Page) {
        super(page);

        this.MacMlogo = page.locator("//img[@class='header-logo']");
        this.booksMenu = page.getByRole('link', {
            name: 'Books',
            exact: true
        });
        this.authorsMenu = page.getByRole('link', {
            name: 'Authors & Illustrators',
            exact: true
        });
        this.articlesMenu = page.getByRole('link', {
            name: 'Articles',
            exact: true
        });
        this.aboutUsMenu = page.getByRole('link', {
            name: 'About Us',
            exact: true
        });
        this.heroSection = page.locator('#home-secondary');
        this.heroCards = this.heroSection.locator('[data-component="article-card"]');
        this.heroCardImages = this.heroSection.locator('img');
        this.heroCardTitles = this.heroSection.locator('h3');
        this.searchIcon = page.locator("//button[@aria-label='Open search']//*[name()='svg']");
        this.searchInput = page.locator("//input[@id='search-input']");
        this.searchResults = page.locator('[data-component="search-results"]');
        this.searchText = page.locator("//input[@value='Search']");

    }

    async openHomePage() {
        await this.navigate('https://www.panmacmillan.com/');
    }

    async verifyLogoVisible() {
        await expect(this.MacMlogo).toBeVisible();

    }
    async verifyHeaderMenusVisible() {
        await expect(this.booksMenu).toBeVisible();
        await expect(this.authorsMenu).toBeVisible();
        await expect(this.articlesMenu).toBeVisible();
        await expect(this.aboutUsMenu).toBeVisible();
        logger.info('All header menus are visible');
    }

    async hoverOnMenu(locator: Locator) {
        await locator.hover();
    }
    async verifyPointerCursor(locator: Locator) {
        const cursorStyle = await locator.evaluate((element) => {
            return window.getComputedStyle(element).cursor;
        });
        expect(cursorStyle).toBe('pointer');

    }
    async verifyHeroCardsCount() {
        logger.info('Verifying hero cards count');
        await expect(this.heroCards).toHaveCount(2);

    }
    async verifyHeroCardImagesVisible() {
        logger.info('Verifying hero card images');
        const count = await this.heroCardImages.count();
        for (let i = 1; i < count; i++) {
            await expect(
                this.heroCardImages.nth(i)
            ).toBeVisible();

        }
    }
    async verifyHeroCardTitlesVisible() {
        logger.info('Verifying hero card titles');
        const count = await this.heroCardTitles.count();
        for (let i = 1; i < count; i++) {
            await expect(
                this.heroCardTitles.nth(i)
            ).toBeVisible();
        }
    }
    async getHeroCardTitle(index: number) {
        const title = await this.heroCardTitles
            .nth(index)
            .textContent();
        logger.info(`Captured hero card title: ${title}`);
        return title?.trim();

    }
    async clickHeroCard(index: number) {
        logger.info(`Clicking hero card ${index}`);
        await this.heroCards.nth(index).click();
    }

    async verifyHeroCardNavigation(title: string) {
        logger.info('Verifying hero card navigation');
        await expect(this.page).not.toHaveURL('/');
        await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
    }

    async verifySearchIconVisible() {
        await expect(this.searchIcon).toBeVisible();
        logger.info('Verified search icon is visible');
    }

    async clickSearchIcon() {
        await this.searchIcon.click();
        logger.info('Clicked search icon');
    }

    async searchBook(searchText: string) {
        await this.searchInput.fill(searchText);
        logger.info(`Entered search query: ${searchText}`);
        await this.searchText.click();
        logger.info('Submitted search query');
    }

    async verifySearchResultsPage(searchText: string) {
        await expect(this.searchHeading(searchText)).toBeVisible();
        await expect(this.searchResultsContainer).toBeVisible();
        await expect(this.bookCardsSearchPage.first()).toBeVisible();
        const count = await this.bookCardsSearchPage.count();
        expect(count).toBeGreaterThan(0);
        logger.info(`Verified search results page loaded with ${count} books`);

    }
    async scrollToBottom() {
        await this.page.evaluate(async () => {
            await new Promise<void>((resolve) => {
                let totalHeight = 0;
                const distance = 500;
                const timer = setInterval(() => {
                    const scrollHeight = document.body.scrollHeight;
                    window.scrollBy(0, distance);
                    totalHeight += distance;
                    if (totalHeight >= scrollHeight) {
                        clearInterval(timer);
                        resolve();
                    }
                }, 300);
            });
        });
        logger.info('Scrolled to bottom of homepage');

    }
    async verifyHomepageBookSections() {
        await this.scrollToBottom();
        await expect(this.sectionHeadings.first()).toBeVisible();
        const headingCount = await this.sectionHeadings.count();
        expect(headingCount).toBeGreaterThanOrEqual(3);
        logger.info(`Verified ${headingCount} homepage book sections`);
        const totalBooks = await this.bookCardsHomepage.count();
        expect(totalBooks).toBeGreaterThanOrEqual(18);
        logger.info(`Verified ${totalBooks} homepage book cards`);
        for (let i = 0; i < totalBooks; i++) {
            await expect(this.bookImages.nth(i)).toBeVisible();
            await expect(this.bookTitles.nth(i)).toBeVisible();
            await expect(this.authorNames.nth(i)).toBeVisible();
            await expect(this.clickableBookLinks.nth(i)).toBeVisible();
        }
        logger.info('Verified homepage book cards structure successfully');
    }

}