import { Page, Locator, expect } from '@playwright/test';
export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly productItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.getByText('Products', {
      exact: true,
    });

    this.productItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator(
      '[data-test="product-sort-container"]'
    );

    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async verifyInventoryPage() {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.productItems.first()).toBeVisible();
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async sortProducts(option: string) {
    await this.sortDropdown.selectOption(option);
  }
 async addProductToCart(productName: string) {
  const product = this.productItems.filter({
    has: this.page.locator('.inventory_item_name', {
      hasText: productName,
    }),
  });

  await product.getByRole('button', {
    name: 'Add to cart',
  }).click();
}

async removeProductFromCart(productName: string) {
  const product = this.productItems.filter({
    has: this.page.locator('.inventory_item_name', {
      hasText: productName,
    }),
  });

  await product.getByRole('button', {
    name: 'Remove',
  }).click();
}

  async openCart() {
    await this.cartIcon.click();
  }

  async verifyCartCount(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }
}
