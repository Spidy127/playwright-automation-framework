import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import users from '../test-data/users.json';

type MyFixtures = {
    loggedInPage: Page;
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
};

export const test = base.extend<MyFixtures>({

    // Raw login page (no pre-login) — for login-specific tests
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotoLoginPage();
        await use(loginPage);
    },

    // Pre-authenticated page for E2E flow tests
    loggedInPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotoLoginPage();
        await loginPage.login(users.standard.username, users.standard.password);
        await page.waitForURL(/inventory/);
        await use(page);
    },

    // Page-object fixtures (available to any test that uses loggedInPage)
    inventoryPage: async ({ loggedInPage }, use) => {
        await use(new InventoryPage(loggedInPage));
    },

    cartPage: async ({ loggedInPage }, use) => {
        await use(new CartPage(loggedInPage));
    },

    checkoutPage: async ({ loggedInPage }, use) => {
        await use(new CheckoutPage(loggedInPage));
    },
});

export { expect } from '@playwright/test';