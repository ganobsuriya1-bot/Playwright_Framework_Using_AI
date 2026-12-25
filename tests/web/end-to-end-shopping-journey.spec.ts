import { randomUUID } from "node:crypto";
import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";
import { RandomDataUtil } from "../../utils/dataGenerator";

test("complete customer shopping journey @e2e @master @sanity @regression @web", async ({
  page,
  homePage,
  registerPage,
  loginPage,
  myAccountPage,
  logoutPage,
  searchResultsPage,
  productPage,
  cartPage,
}) => {
  const generatedEmail = RandomDataUtil.getEmail();
  const customer = {
    firstName: RandomDataUtil.getFirstName(),
    lastName: RandomDataUtil.getLastName(),
    email: generatedEmail.replace("@", `.${randomUUID()}@`),
    telephone: RandomDataUtil.getPhoneNumber(),
    password: RandomDataUtil.getPassword(16),
  };
  const product = Helper.getProductDetails();
  const requestedQuantity = "2";
  const expectedCartTotal = `$${(
    Helper.convertPriceToNumber(product.totalPrice) * Number(requestedQuantity)
  ).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const browserErrors: string[] = [];

  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      browserErrors.push(message.text());
    }
  });

  await test.step("1) Open the application", async () => {
    await expect(page).toHaveTitle("Your Store");
  });

  await test.step("2) Register a new customer with unique data", async () => {
    await homePage.openRegistration();
    expect(await registerPage.isRegistrationPageVisible()).toBeTruthy();
    await registerPage.completeRegistration(customer);
  });

  await test.step("3) Verify successful registration", async () => {
    await expect(page).toHaveTitle("Your Account Has Been Created!");
    await expect(
      page.getByRole("heading", { name: "Your Account Has Been Created!", exact: true }),
    ).toBeVisible();
    expect(await myAccountPage.isLogoutAvailable()).toBeTruthy();
  });

  await test.step("4) Log out", async () => {
    await myAccountPage.logout();
    expect(await logoutPage.isLogoutConfirmationVisible()).toBeTruthy();
    await logoutPage.continueToStore();
  });

  await test.step("5) Log in with the newly created credentials", async () => {
    await homePage.openLogin();
    expect(await loginPage.isLoginPageVisible()).toBeTruthy();
    await loginPage.login(customer.email, customer.password);
  });

  await test.step("6) Verify successful authentication", async () => {
    await expect(page).toHaveURL(/route=account\/account/);
    expect(await myAccountPage.isDashboardVisible()).toBeTruthy();
  });

  await test.step("7) Search for the known product", async () => {
    await homePage.searchFor(product.productName);
    expect(await searchResultsPage.areResultsVisible(product.productName)).toBeTruthy();
  });

  await test.step("8) Open the product details page", async () => {
    await searchResultsPage.openProduct(product.productName);
    expect(await productPage.areProductDetailsVisible(product.productName)).toBeTruthy();
    expect(await productPage.getDisplayedPrice()).toBe(product.totalPrice);
  });

  await test.step("9) Add the product to the cart", async () => {
    await productPage.addToCart(requestedQuantity);
    await expect(productPage.getAddToCartConfirmation()).toBeVisible();
  });

  await test.step("10) Open the shopping cart", async () => {
    await productPage.openShoppingCart();
    await expect(page).toHaveTitle("Shopping Cart");
  });

  await test.step("11) Verify the correct product", async () => {
    expect(await cartPage.isProductPresent(product.productName)).toBeTruthy();
  });

  await test.step("12) Verify the quantity", async () => {
    expect(await cartPage.getProductQuantity(product.productName)).toBe(requestedQuantity);
  });

  await test.step("13) Verify the product price", async () => {
    expect(await cartPage.getProductUnitPrice(product.productName)).toBe(product.totalPrice);
    expect(await cartPage.getProductLineTotal(product.productName)).toBe(expectedCartTotal);
  });

  await test.step("14) Verify the applicable cart total", async () => {
    expect(await cartPage.getCartTotal()).toBe(expectedCartTotal);
  });

  await test.step("15) Verify the journey finishes without errors", async () => {
    expect(browserErrors).toEqual([]);
  });

  console.log("✅ Customer registration, re-login, search, and cart validation completed.");
});


// npx playwright test ./tests/web/end-to-end-shopping-journey.spec.ts --project=chromium --headed  -> code to run in terminal.

//Adding files to github: git add -- tests/web/end-to-end-shopping-journey.spec.ts package.json