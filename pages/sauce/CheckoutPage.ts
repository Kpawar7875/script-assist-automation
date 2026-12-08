
import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly overviewTitle: Locator;
  readonly completeMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');

    this.continueButton = page.getByRole('button', {
      name: 'Continue',
    });

    this.finishButton = page.getByRole('button', {
      name: 'Finish',
    });

    this.cancelButton = page.getByRole('button', {
      name: 'Cancel',
    });

    this.errorMessage = page.locator(
      '[data-test="error"]'
    );

    this.overviewTitle = page.getByText(
      'Checkout: Overview'
    );

    this.completeMessage = page.getByText(
      'Thank you for your order!'
    );
  }

  async enterCustomerInformation(
    first: string,
    last: string,
    postal: string
  ) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(postal);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async verifyCheckoutOverview() {
    await expect(this.overviewTitle).toBeVisible();
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async verifyOrderSuccess() {
    await expect(this.completeMessage).toBeVisible();
  }

  async verifyErrorMessage(message: string) {
    await expect(this.errorMessage).toContainText(message);
  }
}
