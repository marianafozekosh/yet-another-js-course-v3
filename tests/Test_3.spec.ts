import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { ProductPage } from '../pages/product.page';
import { CheckoutPage } from '../pages/checkout.page';


test('Verify user can add product to cart.', async ({ page }) => {
  const productName = 'Slip Joint Pliers';

  const homePage = new HomePage(page);
  await homePage.open();
  await homePage.select(productName);

  const productPage = new ProductPage(page);
  
  
  

await expect(page).toHaveURL(/product/);
await expect (productPage.name).toContainText(productName);
await expect (productPage.price).toContainText('9.17');
await expect(productPage.addToCart).toBeVisible();
await expect(productPage.addToFavorites).toBeVisible();
await productPage.addToCart.click();
await expect (productPage.alert).toBeVisible();
await expect (productPage.alert).toContainText('Product added to shopping cart.');
await expect(productPage.alert).toBeHidden({ timeout: 8000 });
await expect(productPage.header.cartQuantity).toHaveText('1');
await productPage.header.cartItem.click();
await expect(page).toHaveURL(/checkout/);
const checkoutPage = new CheckoutPage(page);

await expect(checkoutPage.productTitle).toContainText(productName);
await expect(checkoutPage.productTitle).toHaveCount(1);
await expect (checkoutPage.proceedButton).toBeVisible();


});




