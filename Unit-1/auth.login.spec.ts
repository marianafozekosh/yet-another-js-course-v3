import {expect, test } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');


test ('Verify login with valid credentials', async ({page}) => {
await page.goto('auth/login');
await page.getByTestId('email').fill('customer@practicesoftwaretesting.com');
await page.locator('[data-test="password"]').fill('welcome01');
await page.locator('[data-test="login-submit"]').click();

await expect (page).toHaveURL('https://practicesoftwaretesting.com/account')

await page.context().storageState({ path: authFile });

});
