import { Locator, Page } from "@playwright/test";

export type CustomerRegistrationData = {
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
  password: string;
};

export class RegisterPage {
  private readonly page: Page;
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly emailField: Locator;
  private readonly telephoneField: Locator;
  private readonly passwordField: Locator;
  private readonly passwordConfirmationField: Locator;
  private readonly privacyPolicyCheckbox: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameField = page.getByRole("textbox", { name: "* First Name" });
    this.lastNameField = page.getByRole("textbox", { name: "* Last Name" });
    this.emailField = page.getByRole("textbox", { name: "* E-Mail" });
    this.telephoneField = page.getByRole("textbox", { name: "* Telephone" });
    this.passwordField = page.getByRole("textbox", { name: "* Password", exact: true });
    this.passwordConfirmationField = page.getByRole("textbox", { name: "* Password Confirm" });
    this.privacyPolicyCheckbox = page.getByRole("checkbox");
    this.continueButton = page.getByRole("button", { name: "Continue", exact: true });
  }

  /**
   * Checks whether the registration form is displayed.
   */
  async isRegistrationPageVisible(): Promise<boolean> {
    const heading = this.page.getByRole("heading", { name: "Register Account", exact: true });
    await heading.waitFor({ state: "visible" });
    return heading.isVisible();
  }

  /**
   * Completes and submits the customer registration form.
   * @param customer - Dynamically generated customer details
   */
  async completeRegistration(customer: CustomerRegistrationData): Promise<void> {
    await this.firstNameField.fill(customer.firstName);
    await this.lastNameField.fill(customer.lastName);
    await this.emailField.fill(customer.email);
    await this.telephoneField.fill(customer.telephone);
    await this.passwordField.fill(customer.password);
    await this.passwordConfirmationField.fill(customer.password);
    await this.privacyPolicyCheckbox.check();
    await this.continueButton.click();
  }
}
