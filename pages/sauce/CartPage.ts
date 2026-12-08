
import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.cartItems = page.locator('.cart_item');

    this.checkoutButton = page.getByRole('button', {
      name: 'Checkout',
    });

    this.continueShoppingButton = page.getByRole('button', {
      name: 'Continue Shopping',
    });
  }

  async verifyCartPage() {
    await expect(
      this.page.getByText('Your Cart')
    ).toBeVisible();
  }

  async verifyProductInCart(productName: string) {
    await expect(
      this.cartItems.filter({ hasText: productName })
    ).toBeVisible();
  }

  async verifyCartItemCount(count: number) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async removeProduct(productName: string) {
    const product = this.cartItems.filter({
      hasText: productName,
    });

    await product.getByRole('button', {
      name: 'Remove',
    }).click();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}
