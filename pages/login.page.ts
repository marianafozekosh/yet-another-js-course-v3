import { Locator, Page,  } from "@playwright/test";
import { HeaderFragment } from "./header.fragment";

export class LoginPage {
  page: Page;
  emailField: Locator;
  passwordField: Locator;
  submitButton: Locator;
  header: HeaderFragment;

  constructor(page: Page){
    this.page = page;
    this.emailField = this.page.locator('[data-test="email"]')
    this.passwordField = this.page.locator('[data-test="password"]')
    this.submitButton = this.page.locator('[data-test="login-submit"]')
    this.header = new HeaderFragment(this.page);
  
  }

  async performLogin(email: string, password: string, ): Promise<void> {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.submitButton.click();
  }
  
}