
import { test } from '@playwright/test';
import { LoginPage } from '../../pages/sauce/LoginPage';
import { InventoryPage } from '../../pages/sauce/InventoryPage';
import { CartPage } from '../../pages/sauce/CartPage';
import { CheckoutPage } from '../../pages/sauce/CheckoutPage';
import { env } from '../../config/env';

test.describe('Sauce Demo - Checkout Tests', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);

    await login.navigate();

    await login.login(
      env.sauceUsername,
      env.saucePassword
    );

    await login.verifyLoginSuccess();

    const inventory = new InventoryPage(page);

    await inventory.addProductToCart(
      'Sauce Labs Backpack'
    );

    await inventory.openCart();

    const cart = new CartPage(page);

    await cart.clickCheckout();
  });

  test('TC_CHECKOUT_001 - Verify checkout information page', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.enterCustomerInformation(
      'Kiran',
      'Pawar',
      '411001'
    );

    await checkout.clickContinue();

    await checkout.verifyCheckoutOverview();
  });

  test('TC_CHECKOUT_002 - Verify mandatory first name validation', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.enterCustomerInformation(
      '',
      'Pawar',
      '411001'
    );

    await checkout.clickContinue();

    await checkout.verifyErrorMessage(
      'First Name is required'
    );
  });

  test('TC_CHECKOUT_003 - Verify mandatory last name validation', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.enterCustomerInformation(
      'Kiran',
      '',
      '411001'
    );

    await checkout.clickContinue();

    await checkout.verifyErrorMessage(
      'Last Name is required'
    );
  });

  test('TC_CHECKOUT_004 - Verify mandatory postal code validation', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.enterCustomerInformation(
      'Kiran',
      'Pawar',
      ''
    );

    await checkout.clickContinue();

    await checkout.verifyErrorMessage(
      'Postal Code is required'
    );
  });

  test('TC_CHECKOUT_005 - Complete successful order', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.enterCustomerInformation(
      'Kiran',
      'Pawar',
      '411001'
    );

    await checkout.clickContinue();

    await checkout.verifyCheckoutOverview();

    await checkout.finishCheckout();

    await checkout.verifyOrderSuccess();
  });

});
