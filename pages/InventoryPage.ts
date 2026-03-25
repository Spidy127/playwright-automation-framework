import { Page, expect } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async addFirstProductToCart() {
        await this.page.locator('.inventory_item button').first().click();
    }

    async addProductByName(productName: string) {
        const product = this.page.locator('.inventory_item').filter({ hasText: productName });
        await product.locator('button').click();
    }

    async getAllProductNames(): Promise<string[]> {
        return this.page.locator('.inventory_item_name').allInnerTexts();
    }

    async getCartCount(): Promise<string> {
        return this.page.locator('.shopping_cart_badge').innerText();
    }

    async waitForCartCount(expectedCount: number) {
        await expect(this.page.locator('.shopping_cart_badge')).toHaveText(String(expectedCount));
    }

    async goTOCart() {
        await this.page.locator('.shopping_cart_link').click();
    }
}