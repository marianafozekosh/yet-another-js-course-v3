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
    this.name = this.page.getByTestId('product-name');
    this.price = this.page.getByTestId('unit-price');
    this.addToCart = this.page.getByTestId('add-to-cart');
    this.addToFavorites = this.page.getByTestId('add-to-favorites');
    this.header = new HeaderFragment (this.page);
  }
}

 
