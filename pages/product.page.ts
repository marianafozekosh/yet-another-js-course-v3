import { Locator, Page  } from "@playwright/test";
import { HeaderFragment } from "./header.fragment";

export class ProductPage {
  page: Page;
  header: HeaderFragment;
  name: Locator;
  price: Locator;
  addToCart: Locator;
  addToFavorites: Locator;
 
  constructor(page: Page){
    this.page = page;
    this.name = this.page.locator('[data-test="product-name"]');
    this.price = this.page.locator('[data-test="unit-price"]');
    this.addToCart = this.page.locator('[data-test="add-to-cart"]');
    this.addToFavorites = this.page.locator('[data-test="add-to-favorites"]');


    this.header = new HeaderFragment (this.page);
  }
}

 
