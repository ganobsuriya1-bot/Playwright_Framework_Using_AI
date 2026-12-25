import { Locator, Page } from "@playwright/test";

export class ProductPage {
  private readonly page: Page;
  private readonly quantityField: Locator;
  private readonly addToCartButton: Locator;
  private readonly addToCartConfirmation: Locator;
  private readonly shoppingCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.quantityField = page.getByRole("textbox", { name: "Qty" });
    this.addToCartButton = page.getByRole("button", { name: "Add to Cart", exact: true });
    this.addToCartConfirmation = page.getByText(/Success: You have added/);
    this.shoppingCartLink = page.getByRole("link", { name: "shopping cart", exact: true });
  }

  /**
   * Checks whether the selected product details are displayed.
   * @param productName - Product name shown on the details page
   */
  async areProductDetailsVisible(productName: string): Promise<boolean> {
      const productHeading = this.page
    .getByRole("heading", { name: productName, exact: true });

  await productHeading.waitFor({
    state: "visible",
    timeout: 10_000,
  });

  return await productHeading.isVisible();
  }

  /**
   * Reads the displayed product price.
   */
  async getDisplayedPrice(): Promise<string> {
    return this.page.getByRole("heading", { level: 2 }).innerText();
  }

  /**
   * Adds the requested quantity of this product to the shopping cart.
   * @param quantity - Number of units to add
   */
  async addToCart(quantity: string): Promise<void> {
    await this.quantityField.fill(quantity);
    await this.addToCartButton.click();
  }

  /**
   * Returns the add-to-cart confirmation locator for an explicit test assertion.
   */
  getAddToCartConfirmation(): Locator {
    return this.addToCartConfirmation;
  }

  /**
   * Opens the cart from the add-to-cart confirmation.
   */
  async openShoppingCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }
}
