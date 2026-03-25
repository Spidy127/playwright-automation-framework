import { expect } from '@playwright/test';
import { test } from '../fixtures/baseTest';
import { logger } from '../utils/logger';

test.describe('Login Tests', () => {

    test('should login successfully with valid credentials', async ({ loginPage, page }) => {
        logger.step('Logging in with standard_user');
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/inventory/);
        logger.info('Login successful — inventory page loaded');
    });

    test('should show error for locked_out_user', async ({ loginPage }) => {
        logger.step('Attempting login with locked_out_user');
        await loginPage.login('locked_out_user', 'secret_sauce');
        const error = await loginPage.getErrorMessage();
        logger.warn('Expected error received:', error);
        expect(error).toContain('Sorry, this user has been locked out');
    });

    test('should show error for wrong password', async ({ loginPage }) => {
        logger.step('Attempting login with invalid credentials');
        await loginPage.login('standard_user', 'wrong_password');
        const error = await loginPage.getErrorMessage();
        logger.warn('Expected error received:', error);
        expect(error).toContain('Username and password do not match');
    });

});