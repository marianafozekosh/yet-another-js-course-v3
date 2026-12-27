import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { PowerTools } from '../pages/categories';




test('Verify user can filter products by category', async ({ page }) => {
   const homePage = new HomePage(page);

    await homePage.open();
    await expect(homePage.product.first()).toBeVisible();
    await homePage.selectCategory(PowerTools.Sander);
    await expect(homePage.filterCompleted).toBeVisible();

    await expect(homePage.product).not.toHaveCount(0);
    
     for (const product of await homePage.product.all()) {
    await expect(product).toContainText(PowerTools.Sander);
  }

});
