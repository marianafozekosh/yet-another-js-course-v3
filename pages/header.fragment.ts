import { Locator, Page  } from "@playwright/test";

export class HeaderFragment {
  page: Page;
  signInButton: Locator;
  navMenu: Locator;
  cartQuantity: Locator;
  cartItem: Locator; 
 

  constructor(page: Page){
    this.page = page;
    this.signInButton = this.page.getByTestId('nav-sign-in')
    this.navMenu = this.page.getByTestId('nav-menu')
    this.cartQuantity = this.page.getByTestId ("cart-quantity")
    this.cartItem = this.page.getByTestId('nav-cart')
    
  }

  async clickSignIn(): Promise<void> {
    await this.signInButton.click();
  
  }


  
}