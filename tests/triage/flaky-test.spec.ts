
import { test, expect } from '@playwright/test';

test.describe('Flaky Test Investigation - Sauce Demo', () => {

  test('TC_TRIAGE_001 - Product page loads successfully', async ({ page }) => {

    // Navigate to application
    await page.goto('/');

    // Login with valid credentials
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Wait for inventory products
    const products = page.locator('.inventory_item');

    await expect(products).toHaveCount(6);

    // Verify product list is visible
    await expect(products.first()).toBeVisible();

  });

});
