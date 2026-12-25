import { Locator, Page } from "@playwright/test";

export class CartPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Checks whether a product is present in the cart.
   * @param productName - Product name to find
   */
  async isProductPresent(productName: string): Promise<boolean> {
    return this.getProductRow(productName).isVisible();
  }

  /**
   * Reads the requested product quantity from its cart row.
   * @param productName - Product name to find
   */
  async getProductQuantity(productName: string): Promise<string> {
    return this.getProductRow(productName).getByRole("textbox").inputValue();
  }

  /**
   * Reads the product's unit price from its cart row.
   * @param productName - Product name to find
   */
  async getProductUnitPrice(productName: string): Promise<string> {
    return this.getProductRow(productName).getByRole("cell").nth(4).innerText();
  }

  /**
   * Reads the product line total from its cart row.
   * @param productName - Product name to find
   */
  async getProductLineTotal(productName: string): Promise<string> {
    return this.getProductRow(productName).getByRole("cell").nth(5).innerText();
  }

  /**
   * Reads the final total from the cart summary.
   */
  async getCartTotal(): Promise<string> {
    return this.page
      .getByRole("row")
      .filter({ has: this.page.getByText("Total:", { exact: true }) })
      .getByRole("cell")
      .nth(1)
      .innerText();
  }

  private getProductRow(productName: string): Locator {
    return this.page
      .getByRole("row")
      .filter({ has: this.page.getByRole("link", { name: productName, exact: true }) });
  }
}
