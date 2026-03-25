import { expect } from '@playwright/test';
import { test } from '../fixtures/baseTest';
import { logger } from '../utils/logger';

test.describe('E2E Purchase Flow', () => {

    test('Complete E2E Purchase flow', async ({
        loggedInPage,
        inventoryPage,
        cartPage,
        checkoutPage,
    }) => {
        logger.step('Adding first product to cart');
        await inventoryPage.addFirstProductToCart();
        await inventoryPage.waitForCartCount(1);

        logger.step('Navigating to cart');
        await inventoryPage.goTOCart();

        const itemsInCart = await cartPage.getItemNames();
        logger.info('Items in cart:', itemsInCart);
        expect(itemsInCart.length).toBe(1);

        logger.step('Proceeding to checkout');
        await cartPage.clickCheckout();

        logger.step('Filling checkout details');
        await checkoutPage.fillDetails('Rohit', 'Raj', '122015');
        await expect(loggedInPage).toHaveURL(/checkout-step-two/);

        const total = await checkoutPage.getOrderTotal();
        logger.info('Order total:', total);

        logger.step('Finishing order');
        await checkoutPage.finishOrder();

        await expect(loggedInPage).toHaveURL(/checkout-complete/);

        const successMessage = await checkoutPage.getSuccessMessage();
        logger.info('Success message:', successMessage);
        expect(successMessage).toBe('Thank you for your order!');
    });

});
