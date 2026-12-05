import { expect, test } from '@playwright/test';

test('Playwright が Chromium で画面を描画できる', async ({ page }) => {
  await page.setContent('<main><h1>Playwright smoke test</h1></main>');

  await expect(page.getByRole('heading', { name: 'Playwright smoke test' })).toBeVisible();
});
