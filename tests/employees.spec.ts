import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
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
});

test('ログインすると従業員一覧を表示する', async ({ page }) => {
  await expect(page.getByRole('heading', { name: '従業員一覧', exact: true })).toBeVisible();
});

test('登録済み従業員の氏名とメールアドレスを同じ行に表示する', async ({ page }) => {
  const nameCell = page.getByRole('gridcell', { name: '山田 花子', exact: true })
    .filter({ visible: true });
  const emailCell = page.getByRole('gridcell', { name: 'hanako.yamada@example.com', exact: true })
    .filter({ visible: true });
  const employeeRow = page.getByRole('row')
    .filter({ has: nameCell })
    .filter({ has: emailCell });

  await expect(employeeRow).toBeVisible();
});
