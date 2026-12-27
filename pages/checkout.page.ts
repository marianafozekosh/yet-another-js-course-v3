import { Locator, Page  } from "@playwright/test";
import { HeaderFragment } from "./header.fragment";

export class CheckoutPage {
  page: Page;
  productTitle: Locator;
  proceedButton: Locator;
  header: HeaderFragment;
 
  constructor(page: Page){
    this.page = page;
    this.productTitle = this.page.getByTestId('product-title');
    this.proceedButton = this.page.getByTestId('proceed-1');

    this.header = new HeaderFragment (this.page);
  }
}
