import { Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async gotoLoginPage() {
        await this.page.goto('/');
    }

    async login(username: string, password: string) {
        await this.page.locator('#user-name').fill(username);
        await this.page.locator('#password').fill(password);
        await this.page.locator('#login-button').click();
    }

    async isLoggedIn(): Promise<boolean> {
        return this.page.url().includes('inventory');
    }

    async getErrorMessage(): Promise<string> {
        const errorBanner = this.page.locator('[data-test="error"]');
        await errorBanner.waitFor({ state: 'visible' });
        return errorBanner.innerText();
    }
}