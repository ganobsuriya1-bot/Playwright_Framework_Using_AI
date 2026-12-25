import { Locator, Page } from "@playwright/test";

export class SearchResultsPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Checks whether the results page for the requested product is displayed.
   * @param productName - Search term displayed on the results page
   */
  async areResultsVisible(productName: string): Promise<boolean> {
    return this.page
      .getByRole("heading", { name: `Search - ${productName}`, exact: true })
      .isVisible();
  }

  /**
   * Opens the exact product from the search results.
   * @param productName - Product to open
   */
  async openProduct(productName: string): Promise<void> {
    await this.page.getByText(productName, { exact: true }).click();
  }
}
