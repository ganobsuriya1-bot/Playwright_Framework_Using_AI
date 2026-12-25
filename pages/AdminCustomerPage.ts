import { Locator, Page, expect } from "@playwright/test";

export class AdminCustomerPage {
  private readonly page: Page;
  private readonly usernameField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;
  private readonly customerMenu: Locator;
  private readonly emailFilter: Locator;
  private readonly filterButton: Locator;
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly customerEmailField: Locator;
  private readonly statusField: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameField = page.getByLabel("Username", { exact: true });
    this.passwordField = page.getByLabel("Password", { exact: true });
    this.loginButton = page.getByRole("button", { name: /Login/ });
    this.customerMenu = page.locator("#menu-customer > a");
    this.emailFilter = page.locator("#input-email");
    this.filterButton = page.locator("#button-filter");
    this.firstNameField = page.locator("#input-firstname");
    this.lastNameField = page.locator("#input-lastname");
    this.customerEmailField = page.locator("#input-email");
    this.statusField = page.locator("#input-status");
  }

  async open(adminUrl: string): Promise<void> {
    await this.page.goto(adminUrl);
    await this.loginButton.waitFor({ state: "visible" });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
    await expect(this.page).toHaveURL(/route=common\/dashboard/);
  }

  async openCustomerList(): Promise<void> {
    await this.customerMenu.click();
    await this.page
      .locator('#menu-customer a[href*="route=customer/customer&"]')
      .click();
    await this.filterButton.waitFor({ state: "visible" });
  }

  async searchCustomer(email: string): Promise<Locator> {
    await this.emailFilter.fill(email);
    await this.filterButton.click();

    const customerRow = this.page.getByRole("row").filter({ hasText: email });
    await customerRow.waitFor({ state: "visible" });
    return customerRow;
  }

  async openCustomerDetails(customerRow: Locator): Promise<void> {
    await customerRow.locator('a[href*="route=customer/customer/edit&"]').click();
  }

  getFirstNameField(): Locator {
    return this.firstNameField;
  }

  getLastNameField(): Locator {
    return this.lastNameField;
  }

  getCustomerEmailField(): Locator {
    return this.customerEmailField;
  }

  getStatusField(): Locator {
    return this.statusField;
  }
}
