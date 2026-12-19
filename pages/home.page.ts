import { Locator, Page } from "@playwright/test";
import { HeaderFragment } from "./header.fragment";

export class HomePage{
     page: Page;
     header: HeaderFragment;
     product: Locator;

    constructor(page: Page){
    this.page = page;
    this.header = new HeaderFragment(this.page);
    this.product = this.page.locator('[data-test="product-name"]')
  }

  async open(): Promise<void> {
  await this.page.goto("https://practicesoftwaretesting.com");
}

async select(name: string): Promise<void> {
  await this.product.filter({ hasText: name }).click();
}
}
