import { Locator, Page } from "@playwright/test";

export class LogoutPage {
  private readonly page: Page;
  private readonly logoutHeading: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutHeading = page.getByRole("heading", { name: "Account Logout" });
    this.continueLink = page.getByRole("link", { name: "Continue", exact: true });
  }

  /**
   * Checks whether the logout confirmation is displayed.
   */
  async isLogoutConfirmationVisible(): Promise<boolean> {
    return this.logoutHeading.isVisible();
  }

  /**
   * Returns to the store after logout.
   */
  async continueToStore(): Promise<void> {
    await this.continueLink.click();
  }
}
