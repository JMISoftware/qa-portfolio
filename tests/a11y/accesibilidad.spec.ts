import { test, expect, Page, TestInfo } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function auditar(page: Page, url: string, info: TestInfo) {
  await page.goto(url);
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  const resumen = violations.map(v => ({
    regla: v.id, impacto: v.impact, elementos: v.nodes.length, ayuda: v.helpUrl,
  }));
  await info.attach('violaciones.json', {
    body: JSON.stringify(resumen, null, 2), contentType: 'application/json',
  });
  return resumen;
}

test('login de SauceDemo sin violaciones críticas', async ({ page }, info) => {
  const resumen = await auditar(page, 'https://www.saucedemo.com', info);
  expect(resumen.filter(v => v.impacto === 'critical')).toEqual([]);
});

test('detecta problemas en la demo inaccesible de Deque', async ({ page }, info) => {
  const resumen = await auditar(page, 'https://dequeuniversity.com/demo/mars/', info);
  expect(resumen.length).toBeGreaterThan(0);
});
