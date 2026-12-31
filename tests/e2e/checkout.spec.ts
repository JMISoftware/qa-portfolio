import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ShopPage } from '../../pages/ShopPage';

test('compra completa de un producto', async ({ page }) => {
  await new LoginPage(page).login('standard_user');
  const shop = new ShopPage(page);
  await shop.addToCart('sauce-labs-backpack');
  await shop.checkout('Ana', 'Pérez', '1000');
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  await page.getByTestId('finish').click();
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
});
