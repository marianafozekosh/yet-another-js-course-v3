import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { ProductPage } from '../pages/product.page';


test('Verify user can view product details', async ({ page }) => {
  const productName = 'Combination Pliers';

  const homePage = new HomePage(page);
  await homePage.open();
  await homePage.select(productName);

  const productPage = new ProductPage(page);
  

await expect(page).toHaveURL(/product/);
await expect (productPage.name).toContainText(productName);
await expect (productPage.price).toContainText('14.15');
await expect(productPage.addToCart).toBeVisible();
await expect(productPage.addToFavorites).toBeVisible();
});
