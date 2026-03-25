import { Page } from '@playwright/test';

export class CartPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async clickCheckout() {
        await this.page.locator('#checkout').click();
    }

    async getItemNames(): Promise<string[]> {
        return this.page.locator('.cart_item .inventory_item_name').allInnerTexts();
    }

    async removeItem(productName: string) {
        const item = this.page.locator('.cart_item').filter({ hasText: productName });
        await item.locator('button[id^="remove"]').click();
    }

    async continueShopping() {
        await this.page.locator('#continue-shopping').click();
    }
}