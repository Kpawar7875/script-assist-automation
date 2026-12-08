import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/sauce/LoginPage';
import { InventoryPage } from '../../pages/sauce/InventoryPage';
import { env } from '../../config/env';

test.describe('Sauce Demo - Inventory Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      env.sauceUsername,
      env.saucePassword
    );

    await loginPage.verifyLoginSuccess();
  });

  test('TC_INV_001 - Verify inventory products', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.verifyInventoryPage();

    const count = await inventory.getProductCount();

    expect(count).toBe(6);
  });

  test('TC_INV_002 - Sort products A to Z', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.sortProducts('az');

    const names = await page.locator('.inventory_item_name')
      .allTextContents();

    expect(names).toEqual([...names].sort());
  });

  test('TC_INV_003 - Sort products Price Low to High', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.sortProducts('lohi');

    const prices = await page.locator('.inventory_item_price')
      .allTextContents();

    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    expect(numericPrices).toEqual(
      [...numericPrices].sort((a, b) => a - b)
    );
  });

  test('TC_INV_004 - Add product to cart', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addProductToCart(
      'Sauce Labs Backpack'
    );

    await inventory.verifyCartCount('1');
  });

  test('TC_INV_005 - Remove product from cart', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addProductToCart(
      'Sauce Labs Backpack'
    );

    await inventory.removeProductFromCart(
      'Sauce Labs Backpack'
    );

    await expect(inventory.cartBadge).toHaveCount(0);
  });

});
