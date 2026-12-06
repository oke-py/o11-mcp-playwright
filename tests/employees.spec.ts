import { randomUUID } from 'node:crypto';
import { expect, test, type Page } from '@playwright/test';

function listHeading(page: Page) {
  return page.getByRole('heading', { name: '従業員一覧', exact: true });
}

function registrationHeading(page: Page) {
  return page.getByRole('heading', { name: '従業員登録', exact: true });
}

function visibleGridCell(page: Page, value: string) {
  return page.getByRole('gridcell', { name: value, exact: true }).filter({ visible: true });
}

function employeeRow(page: Page, name: string, email: string) {
  return page.getByRole('row')
    .filter({ has: visibleGridCell(page, name) })
    .filter({ has: visibleGridCell(page, email) });
}

async function submitRegistration(page: Page, name: string, email: string) {
  await page.getByRole('link', { name: '従業員を登録', exact: true }).click({ timeout: 5_000 });
  await expect(registrationHeading(page)).toBeVisible();
  await page.getByLabel(/^氏名\*?$/).fill(name);
  await page.getByLabel(/^メールアドレス\*?$/).fill(email);
  await page.getByRole('button', { name: '保存', exact: true }).click();
}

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
  await expect(listHeading(page)).toBeVisible();
});

test('登録済み従業員の氏名とメールアドレスを同じ行に表示する', async ({ page }) => {
  await expect(employeeRow(page, '山田 花子', 'hanako.yamada@example.com')).toBeVisible();
});

test('従業員を登録すると再読み込み後も一覧に表示する', async ({ page }) => {
  const name = '佐藤 美咲';
  const email = `employee-${randomUUID()}@example.com`;

  await submitRegistration(page, `  ${name}  `, `  ${email}  `);

  await expect(listHeading(page)).toBeVisible();
  const row = employeeRow(page, name, email);
  await expect(row).toBeVisible();
  await page.reload();
  await expect(row).toBeVisible();
  const values = await row.getByRole('gridcell').filter({ visible: true }).allTextContents();
  expect(values).toEqual([name, email]);
});

const invalidRegistrations = [
  { title: '氏名が空欄', name: '', error: '氏名を入力してください。' },
  { title: '氏名が空白のみ', name: '   ', error: '氏名を入力してください。' },
  { title: 'メールアドレスが空欄', email: '', error: 'メールアドレスを入力してください。' },
  { title: 'メールアドレスが形式不正', email: 'not-an-email', error: '有効なメールアドレスを入力してください。' },
];

for (const invalid of invalidRegistrations) {
  test(`登録できない（${invalid.title}）`, async ({ page }) => {
    const id = randomUUID();
    const name = invalid.name ?? `検証用 ${id}`;
    const email = invalid.email ?? `employee-${id}@example.com`;
    const marker = invalid.name === undefined ? name : email;

    await submitRegistration(page, name, email);

    await expect(page.getByText(invalid.error, { exact: true })).toBeVisible();
    await expect(registrationHeading(page)).toBeVisible();

    await page.goto('./');
    await expect(page.getByRole('gridcell').filter({ visible: true }).first()).toBeVisible();
    await expect(visibleGridCell(page, marker)).toHaveCount(0);
  });
}
