import { Locator, Page } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailField = page.getByRole("textbox", { name: "E-Mail Address" });
    this.passwordField = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: "Login", exact: true });
  }

  /**
   * Checks whether the returning-customer login form is displayed.
   */
  async isLoginPageVisible(): Promise<boolean> {
    const heading = this.page.getByRole("heading", { name: "Returning Customer", exact: true });
    await heading.waitFor({ state: "visible" });
    return heading.isVisible();
  }

  /**
   * Authenticates with the supplied customer credentials.
   * @param email - Customer email address
   * @param password - Customer password
   */
  async login(email: string, password: string): Promise<void> {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }
}
