import { Locator, Page } from "@playwright/test";
import { HeaderFragment } from "./header.fragment";
import { HandTools, PowerTools, Other } from './categories';

export class HomePage{
     page: Page;
     header: HeaderFragment;
     product: Locator;
     sort: Locator;
     sortingCompleted: Locator;
     productPrice: Locator;
     filterCompleted: Locator;

    constructor(page: Page){
    this.page = page;
    this.header = new HeaderFragment(this.page);
    this.product = this.page.getByTestId('product-name')
    this.sort = this.page.getByTestId('sort')
    this.sortingCompleted = this.page.getByTestId('sorting_completed')
    this.productPrice = this.page.getByTestId('product-price')
    this.filterCompleted = this.page.getByTestId('filter_completed')
    
  }

  async open(): Promise<void> {
  await this.page.goto("/");
}

async select(name: string): Promise<void> {
  await this.product.filter({ hasText: name }).click();
}

async selectCategory(category: HandTools | PowerTools | Other): Promise<void> {
  await this.page.getByLabel(category , { exact: true }).check();
}
}







