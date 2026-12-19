import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { AccountPage } from '../pages/account.page';
import { HomePage } from '../pages/home.page';


test('Verify login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);
  const homePage = new HomePage(page);

  await homePage.open();
  await homePage.header.clickSignIn();

  await loginPage.performLogin('customer@practicesoftwaretesting.com','welcome01');
  
await expect(page).toHaveURL("https://practicesoftwaretesting.com/account") 
await expect(accountPage.title).toContainText('My account');
await expect(accountPage.header.navMenu).toContainText('Jane Doe');
});

