import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/home.page';


const sortOptions = [
  { option: 'Name (A - Z)', sort: (names: string[]) => [...names].sort() },
  { option: 'Name (Z - A)', sort: (names: string[]) => [...names].sort().reverse() },
];

for (const { option, sort } of sortOptions){

test(`Verify user can sort products by ${option}`, async ({ page }) => {

  const homePage = new HomePage(page);
    await homePage.open();
    await expect(homePage.product.first()).toBeVisible();
    await homePage.sort.selectOption(option);
    await expect(homePage.sortingCompleted).toBeVisible();

  const names = await homePage.product.allInnerTexts();

  const sorted = sort(names);
  await expect(homePage.product).toHaveText(sorted);
});
}





