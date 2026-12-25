import { Locator, Page } from "@playwright/test";

export class MyAccountPage {
  private readonly page: Page;
  private readonly dashboardHeading: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardHeading = page
      .locator("#content")
      .getByRole("heading", { name: "My Account", exact: true });
    this.logoutLink = page.getByRole("link", { name: "Logout", exact: true });
  }

  /**
   * Checks whether the authenticated account dashboard is displayed.
   */
  async isDashboardVisible(): Promise<boolean> {
    return this.dashboardHeading.isVisible();
  }

  /**
   * Checks whether the authenticated account navigation offers logout.
   */
  async isLogoutAvailable(): Promise<boolean> {
    return this.logoutLink.isVisible();
  }

  /**
   * Logs out the current customer.
   */
  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
