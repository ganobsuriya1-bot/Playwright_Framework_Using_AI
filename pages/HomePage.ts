import { Locator, Page } from "@playwright/test";

export class HomePage {
  private readonly page: Page;
  private readonly myAccountLink: Locator;
  private readonly searchField: Locator;

  constructor(page: Page) {
    this.page = page;
    this.myAccountLink = page.locator('a[title="My Account"]');
    this.searchField = page.getByRole("textbox", { name: "Search" });
  }

  /**
   * Opens the registration page from the My Account menu.
   */
  async openRegistration(): Promise<void> {
    await this.myAccountLink.click();
    await Promise.all([
      this.page.waitForURL(/route=account\/register/),
      this.page.getByRole("link", { name: "Register", exact: true }).first().click(),
    ]);
  }

  /**
   * Opens the login page from the My Account menu.
   */
  async openLogin(): Promise<void> {
    await this.myAccountLink.click();
    await Promise.all([
      this.page.waitForURL(/route=account\/login/),
      this.page.getByRole("link", { name: "Login", exact: true }).first().click(),
    ]);
  }

  /**
   * Searches the store for a product.
   * @param productName - Product name to search for
   */
  async searchFor(productName: string): Promise<void> {
    await this.searchField.fill(productName);
    await this.searchField.press("Enter");
  }
}
