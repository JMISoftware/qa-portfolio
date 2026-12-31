import { Page } from '@playwright/test';

export class ShopPage {
  constructor(private page: Page) {}

  async addToCart(slug: string) {
    await this.page.getByTestId(`add-to-cart-${slug}`).click();
  }

  async checkout(first: string, last: string, zip: string) {
    await this.page.getByTestId('shopping-cart-link').click();
    await this.page.getByTestId('checkout').click();
    await this.page.getByTestId('firstName').fill(first);
    await this.page.getByTestId('lastName').fill(last);
    await this.page.getByTestId('postalCode').fill(zip);
    await this.page.getByTestId('continue').click();
  }
}
