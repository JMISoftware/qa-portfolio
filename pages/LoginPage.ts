import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async login(user: string, password = 'secret_sauce') {
    await this.page.goto('/');
    await this.page.getByTestId('username').fill(user);
    await this.page.getByTestId('password').fill(password);
    await this.page.getByTestId('login-button').click();
  }
}
