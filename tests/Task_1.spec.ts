import { expect, test } from '@playwright/test';
import path from 'path';
import { AccountPage } from '../pages/account.page';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

test.use({ storageState: authFile });

test('Verify login with valid credentials', async ({ page }) => {
  const accountPage = new AccountPage(page);

  await page.goto('account');

  await expect(page).toHaveURL('/account');
  await expect(accountPage.title).toContainText('My account');
  await expect(accountPage.header.navMenu).toContainText('Jane Doe');
});
