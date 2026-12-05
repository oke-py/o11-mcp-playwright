import { expect, test } from '@playwright/test';

test('ログインすると従業員一覧を表示する', async ({ page }) => {
  const username = process.env.EMPLOYEES_USERNAME;
  const password = process.env.EMPLOYEES_PASSWORD;
  if (!username || !password) {
    throw new Error('.env に EMPLOYEES_USERNAME と EMPLOYEES_PASSWORD を設定してください');
  }

  await page.goto('./Login');
  await page.getByLabel(/^Username\*?$/).fill(username);
  await page.getByLabel(/^Password\*?$/).fill(password);
  await page.getByRole('button', { name: 'Login', exact: true }).click();

  await expect(page).toHaveURL(/\/Employees\/(?:EmployeesList)?(?:[?#].*)?$/);
  await expect(page.getByRole('heading', { name: '従業員一覧', exact: true })).toBeVisible();
});
