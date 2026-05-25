import { Page, Locator, expect } from '@playwright/test';
import logger from '../utils/logger.js';
export class BasePage {
    protected page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    async navigate(url: string) {
        await this.page.goto(url);
    }
    async click(locator: Locator) {
        await locator.click();
    }
    async fill(locator: Locator, text: string) {
        await locator.fill(text);
    }
    async isVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }
    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    async waitForElementVisible(locator: Locator) {
        await locator.waitFor({state: 'visible'});
    }
    async getText(locator: Locator) {
    return await locator.textContent();

}
async hover(locator: Locator) {
    await locator.hover();
}

async scrollIntoView(locator: Locator) {
    await locator.scrollIntoViewIfNeeded();
}



}