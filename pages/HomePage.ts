import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage.js';
import logger from '../utils/logger.js';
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
    readonly promotionalBannerCta: Locator;
    readonly bookRows: Locator;
    readonly editorialLargeSection: Locator;
    readonly editorialSmallSection: Locator;
    readonly bottomFeatureSection: Locator;
    readonly newsletterHeading: Locator;
    readonly newsletterEmailInput: Locator;
    readonly newsletterConsentCheckbox: Locator;
    readonly subscribeButton: Locator;
    readonly newsletterForm: Locator;
    readonly newsletterSuccessMessage: Locator;
    readonly continueBrowsingAfterSubscription: Locator;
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
        this.page.getByRole('heading', {
            name: `Your search for '${searchText}'`,
        });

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
        this.promotionalBannerCta = page.locator('[data-component="banner"]');
        this.bookRows = page.locator('[data-component="isbn-list"]');
        this.editorialLargeSection = page.locator('#home-tertiary');
        this.editorialSmallSection = page.locator(
            'section[data-component="featured-articles"]:has(ul.grid)'
        );
        this.bottomFeatureSection = page.locator('#home-quaternary');

        this.newsletterForm = page.locator('#newsletterform');
        this.newsletterHeading = page.getByRole('heading', { name: 'Ready for your next read?' });
        this.newsletterEmailInput = page.locator('#newsletterform input[type="email"]');
        this.newsletterConsentCheckbox = this.newsletterForm.locator('#ci_userConsentCheckBox');
        this.subscribeButton = this.newsletterForm.getByRole('button', { name: 'Subscribe' });
        this.newsletterSuccessMessage = page.locator('text=Thank you for subscribing');
        this.continueBrowsingAfterSubscription = page.getByRole('button', { name: 'Continue' });
    }

    // async returnToHomepage() {
    //     await this.MacMlogo.click();
    //     await expect(this.MacMlogo).toBeVisible();
    //     await expect(this.clickableBookLinks.first()).toBeVisible();
    //     logger.info('Returned to homepage');
    // }
async returnToHomepage() {
    await this.MacMlogo.click();
    await this.page.waitForLoadState('networkidle');
    await expect(
        this.page.locator('[data-component="isbn-list"]').first()
    ).toBeVisible();
    logger.info('Returned to homepage');
}
    async getHomepageBookCards() {
        return this.bookCardsHomepage.evaluateAll((items) =>
            items.map((item) => ({
                title: item.querySelector('h3')?.textContent?.trim() ?? '',
                href: item.querySelector('a')?.getAttribute('href')?.trim() ?? '',
            }))
        );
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

    async scrollToPromotionalBanner() {
        await this.promotionalBannerCta.scrollIntoViewIfNeeded();
        logger.info('Scrolled to promotional banner');
    }

    async verifyPromotionalBannerCtaVisible() {
        await expect(this.promotionalBannerCta).toBeVisible();
        logger.info('Verified promotional banner CTA is visible');
    }

    async verifyPromotionalBannerCtaEnabled() {
        await expect(this.promotionalBannerCta).toBeEnabled();
        logger.info('Verified promotional banner CTA is enabled');
    }

    async getPromotionalBannerCtaLabel() {
        const ctaText = (await this.promotionalBannerCta.textContent())?.trim() ?? '';
        const bannerLabel = ctaText.replace(/^click here to\s+/i, '').trim();
        expect(bannerLabel).toBeTruthy();
        logger.info(`Captured promotional banner CTA label: ${bannerLabel}`);
        return bannerLabel;
    }

    async verifyPromotionalBannerCtaLabelOnHomepage(bannerLabel: string) {
        await expect(this.promotionalBannerCta).toContainText(bannerLabel);
        logger.info(`Verified promotional banner CTA displays "${bannerLabel}" on homepage`);
    }

    async getPromotionalBannerCtaHref() {
        const href = await this.promotionalBannerCta.getAttribute('href');
        expect(href).toBeTruthy();
        logger.info(`Captured promotional banner CTA href: ${href}`);
        return href!.trim();
    }

    async clickPromotionalBannerCta() {
        await this.promotionalBannerCta.click();
        logger.info('Clicked promotional banner CTA');
    }

    async verifyPromotionalBannerNavigation(
        expectedHref: string,
        bannerLabel: string
    ) {
        logger.info('Verifying promotional banner CTA navigation');
        await expect(this.page).toHaveURL(new RegExp(expectedHref));
        await expect(
            this.page.getByText(bannerLabel, { exact: true }).first()
        ).toBeVisible();
        logger.info(
            `Verified navigation to ${expectedHref} with banner label "${bannerLabel}"`
        );
    }

    async verifyBookRowsVisible() {
        await expect(this.bookRows.first()).toBeVisible();
        await expect(this.clickableBookLinks.first()).toBeVisible();
        logger.info('Verified homepage book rows are visible');
    }


    async scrollToEditorialSection() {
        const secondBookRow = this.bookRows.nth(1);
        await secondBookRow.scrollIntoViewIfNeeded();
        await this.editorialLargeSection.scrollIntoViewIfNeeded();
        logger.info('Scrolled to editorial section below second book row');
    }

    async verifyEditorialSectionLayout() {
        await expect(this.editorialLargeSection).toBeVisible();
        await expect(this.editorialSmallSection).toBeVisible();

        const largeCards = this.editorialLargeSection.locator('ul > li');
        const smallCards = this.editorialSmallSection.locator('ul > li');
        await expect(largeCards).toHaveCount(2);
        await expect(smallCards).toHaveCount(2);

        const largeHeights = await largeCards.evaluateAll((items) =>
            items.map((item) => Math.round(item.getBoundingClientRect().height))
        );
        const smallHeights = await smallCards.evaluateAll((items) =>
            items.map((item) => Math.round(item.getBoundingClientRect().height))
        );

        for (const height of largeHeights) {
            expect(height).toBeGreaterThan(350);
        }
        for (const height of smallHeights) {
            expect(height).toBeLessThan(350);
        }

        await expect(
            this.editorialLargeSection.locator('h2, h3').first()
        ).toBeVisible();
        await expect(
            this.editorialSmallSection.locator('h2, h3').first()
        ).toBeVisible();

        logger.info(
            'Verified editorial section: 4 cards (2 large, 2 small) with headings'
        );
    }

    async getEditorialCards() {
        return this.page
            .locator(
                '#home-tertiary ul > li a, section[data-component="featured-articles"]:has(ul.grid) ul > li a'
            )
            .evaluateAll((links) =>
                links.map((link) => ({
                    title:
                        link.querySelector('h2, h3')?.textContent?.trim() ?? '',
                    href: link.getAttribute('href')?.trim() ?? '',
                }))
            );
    }

    async verifyEditorialCardsNavigation() {
        const editorialLinks = this.page.locator(
            '#home-tertiary ul > li a, section[data-component="featured-articles"]:has(ul.grid) ul > li a'
        );
        const cards = await this.getEditorialCards();
        expect(cards.length).toBe(4);

        for (let i = 0; i < cards.length; i++) {
            const { title: cardTitle, href: cardHref } = cards[i];
            expect(cardTitle).toBeTruthy();
            expect(cardHref).toBeTruthy();

            const link = editorialLinks.nth(i);
            await link.scrollIntoViewIfNeeded();
            const escapedHref = cardHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            await Promise.all([
                this.page.waitForURL(new RegExp(escapedHref)),
                link.click({ force: true }),
            ]);
            logger.info(`Clicked editorial card ${i}: ${cardTitle}`);
            await expect(this.page.getByRole('heading', { name: cardTitle }).first()).toBeVisible();
            await this.verifyNoErrorPage();

            if (i < cards.length - 1) {
                await this.returnToHomepage();
                await this.scrollToEditorialSection();
            }
        }
        logger.info('Verified navigation for all editorial content cards');
    }

    async scrollToBottomFeatureSection() {
        await this.bottomFeatureSection.scrollIntoViewIfNeeded();
        logger.info('Scrolled to bottom feature cards section');
    }

    async verifyBottomFeatureCardsVisible() {
        const featureCards = this.bottomFeatureSection.locator('ul > li');
        await expect(featureCards).toHaveCount(2);
        await expect(featureCards.first()).toBeVisible();
        await expect(featureCards.nth(1)).toBeVisible();
        logger.info('Verified bottom feature cards section is visible');
    }

    async getBottomFeatureCards() {
        return this.bottomFeatureSection.locator('ul > li a').evaluateAll((links) =>
            links.map((link) => ({
                title: link.querySelector('h2, h3')?.textContent?.trim() ?? '',
                href: link.getAttribute('href')?.trim() ?? '',
            }))
        );
    }

    async verifyBottomFeatureCardsNavigation() {
        const featureLinks = this.bottomFeatureSection.locator('ul > li a');
        const cards = await this.getBottomFeatureCards();
        expect(cards.length).toBe(2);

        for (let i = 0; i < cards.length; i++) {
            const { title: cardTitle, href: cardHref } = cards[i];
            expect(cardTitle).toBeTruthy();
            expect(cardHref).toBeTruthy();

            const link = featureLinks.nth(i);
            await link.scrollIntoViewIfNeeded();
            const escapedHref = cardHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            await Promise.all([
                this.page.waitForURL(new RegExp(escapedHref)),
                link.click({ force: true }),
            ]);
            logger.info(`Clicked bottom feature card ${i}: ${cardTitle}`);
            await expect(this.page.getByRole('heading', { name: cardTitle }).first()).toBeVisible();
            await this.verifyNoErrorPage();

            if (i < cards.length - 1) {
                await this.returnToHomepage();
                await this.scrollToBottomFeatureSection();
            }
        }
        logger.info('Verified navigation for all bottom feature cards');
    }

    async verifyNoErrorPage() {
        await expect(this.page).not.toHaveURL(/404|error/i);
        await expect(this.page.getByRole('heading', { name: /404|not found/i })).toHaveCount(0);
        logger.info('Verified page is not an error page');
    }

    async scrollToNewsletterSection() {
        await this.newsletterHeading.scrollIntoViewIfNeeded();
        logger.info('Scrolled to newsletter section');
    }
    async verifyNewsletterSectionVisible() {
        await expect(this.newsletterHeading).toBeVisible();
        await expect(this.newsletterEmailInput).toBeVisible();
        await expect(this.subscribeButton).toBeVisible();
        logger.info('Verified newsletter section visibility');
    }
    async subscribeToNewsletter(email: string) {

        await this.newsletterEmailInput.fill(email);
        await this.newsletterConsentCheckbox.check();
        await this.subscribeButton.click();
        logger.info(`Subscribed using email: ${email}`);
    }
    async verifyNewsletterSubscriptionSuccess() {

        await expect(this.newsletterSuccessMessage).toBeVisible();
        await this.continueBrowsingAfterSubscription.click();
        logger.info('Verified newsletter subscription success message');
    }
    async submitNewsletterWithoutEmail() {
        await this.subscribeButton.click();
        logger.info('Clicked Subscribe without entering email');
    }
    async verifyEmailRequiredValidation() {

        const isValid = await this.newsletterEmailInput.evaluate(
            (el: HTMLInputElement) => el.checkValidity()
        );
        expect(isValid).toBeFalsy();
        logger.info('Verified email required validation');
    }
    async submitInvalidNewsletterEmail() {

        await this.newsletterEmailInput.fill('abc123');
        await this.subscribeButton.click();
        logger.info('Submitted invalid email');
    }

    async verifyInvalidEmailValidation() {

        const isValid = await this.newsletterEmailInput.evaluate(
            (el: HTMLInputElement) => el.checkValidity()
        );
        expect(isValid).toBeFalsy();
        logger.info('Verified invalid email validation');
    }
    async submitWithoutConsent(email: string) {

        await this.newsletterEmailInput.fill(email);
        await this.subscribeButton.click();
        logger.info('Attempted subscription without consent');
    }
    async verifyConsentValidation() {

        const isChecked =
            await this.newsletterConsentCheckbox.isChecked();
        expect(isChecked).toBeFalsy();
        logger.info('Verified consent checkbox not selected');
    }
}



