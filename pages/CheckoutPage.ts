import { Page } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async fillDetails(firstName: string, lastName: string, postalCode: string) {
        await this.page.locator('#first-name').fill(firstName);
        await this.page.locator('#last-name').fill(lastName);
        await this.page.locator('#postal-code').fill(postalCode);
        await this.page.locator('#continue').click();
    }

    async finishOrder() {
        await this.page.locator('#finish').waitFor();
        await this.page.locator('#finish').click();
    }

    async getSuccessMessage(): Promise<string> {
        const successMessage = this.page.locator('.complete-header');
        await successMessage.waitFor();
        return successMessage.innerText();
    }

    async getOrderTotal(): Promise<string> {
        return this.page.locator('.summary_total_label').innerText();
    }
}