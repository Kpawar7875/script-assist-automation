
import { test } from '@playwright/test';
import { LoginPage } from '../../pages/sauce/LoginPage';
import { InventoryPage } from '../../pages/sauce/InventoryPage';
import { CartPage } from '../../pages/sauce/CartPage';
import { env } from '../../config/env';

test.describe('Sauce Demo - Cart Tests', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);

    await login.navigate();

    await login.login(
      env.sauceUsername,
      env.saucePassword
    );

    await login.verifyLoginSuccess();
  });

  test('TC_CART_001 - Verify cart page', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.addProductToCart('Sauce Labs Backpack');
    await inventory.openCart();

    await cart.verifyCartPage();
  });

  test('TC_CART_002 - Verify product in cart', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.addProductToCart('Sauce Labs Backpack');
    await inventory.openCart();

    await cart.verifyProductInCart('Sauce Labs Backpack');
  });

  test('TC_CART_003 - Verify cart item count', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.addProductToCart('Sauce Labs Backpack');
    await inventory.addProductToCart('Sauce Labs Bike Light');

    await inventory.openCart();

    await cart.verifyCartItemCount(2);
  });

  test('TC_CART_004 - Remove product from cart', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.addProductToCart('Sauce Labs Backpack');
    await inventory.openCart();

    await cart.removeProduct('Sauce Labs Backpack');

    await cart.verifyCartItemCount(0);
  });

  test('TC_CART_005 - Continue shopping', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.openCart();

    await cart.continueShopping();

    await inventory.verifyInventoryPage();
  });

});

