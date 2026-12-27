import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/home.page';


const toNumber = (text: string) => parseFloat(text.replace('$', ''));

const sortOptions = [
  { option: 'Price (Low - High)', sort: (price: string[]) => [...price].sort((a, b) => toNumber(a) - toNumber(b)) },
  { option: 'Price (High - Low)', sort: (price: string[]) => [...price].sort((a, b) => toNumber(b) - toNumber(a)) },
];

for (const { option, sort } of sortOptions){

test(`Verify user can sort products by ${option}`, async ({ page }) => {

  const homePage = new HomePage(page);
    await homePage.open();
    await expect(homePage.product.first()).toBeVisible();
    await homePage.sort.selectOption(option);
    await expect(homePage.sortingCompleted).toBeVisible();

  const price = await homePage.productPrice.allInnerTexts();

  const sorted = sort(price);
  await expect(homePage.productPrice).toHaveText(sorted);
});
}


