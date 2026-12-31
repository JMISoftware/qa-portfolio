import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('un usuario válido accede al catálogo', async ({ page }) => {
  await new LoginPage(page).login('standard_user');
  await expect(page).toHaveURL(/inventory/);
});

for (const { caso, user, password, error } of [
  { caso: 'usuario bloqueado', user: 'locked_out_user', password: 'secret_sauce', error: 'locked out' },
  { caso: 'contraseña incorrecta', user: 'standard_user', password: 'mala', error: 'do not match' },
]) {
  test(`rechaza: ${caso}`, async ({ page }) => {
    await new LoginPage(page).login(user, password);
    await expect(page.getByTestId('error')).toContainText(error);
  });
}
