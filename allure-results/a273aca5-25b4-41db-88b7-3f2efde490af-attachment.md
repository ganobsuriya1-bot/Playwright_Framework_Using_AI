# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\end-to-end-shopping-journey.spec.ts >> complete customer shopping journey @master @sanity @regression @web
- Location: tests\web\end-to-end-shopping-journey.spec.ts:6:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/Success: You have added/)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText(/Success: You have added/) with timeout 5000ms
  - waiting for getByText(/Success: You have added/)

```

```yaml
- navigation:
  - button "$ Currency ":
    - strong: $
    - text: Currency 
  - list:
    - listitem:
      - link "":
        - /url: http://localhost:8080/opencart/upload/index.php?route=information/contact
      - text: "123456789"
    - listitem:
      - link " My Account":
        - /url: http://localhost:8080/opencart/upload/index.php?route=account/account
    - listitem:
      - link " Wish List (0)":
        - /url: http://localhost:8080/opencart/upload/index.php?route=account/wishlist
    - listitem:
      - link " Shopping Cart":
        - /url: http://localhost:8080/opencart/upload/index.php?route=checkout/cart
    - listitem:
      - link " Checkout":
        - /url: http://localhost:8080/opencart/upload/index.php?route=checkout/checkout
- banner:
  - link "Your Store":
    - /url: http://localhost:8080/opencart/upload/index.php?route=common/home
    - img "Your Store"
  - textbox "Search": MacBook
  - button ""
  - button " 2 item(s) - $1,204.00"
- navigation:
  - list:
    - listitem:
      - link "Desktops":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/category&path=20
    - listitem:
      - link "Laptops & Notebooks":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/category&path=18
    - listitem:
      - link "Components":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/category&path=25
    - listitem:
      - link "Tablets":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/category&path=57
    - listitem:
      - link "Software":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/category&path=17
    - listitem:
      - link "Phones & PDAs":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/category&path=24
    - listitem:
      - link "Cameras":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/category&path=33
    - listitem:
      - link "MP3 Players":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/category&path=34
- list:
  - listitem:
    - link "":
      - /url: http://localhost:8080/opencart/upload/index.php?route=common/home
  - listitem:
    - link "Search":
      - /url: http://localhost:8080/opencart/upload/index.php?route=product/search&search=MacBook
  - listitem:
    - link "MacBook":
      - /url: http://localhost:8080/opencart/upload/index.php?route=product/product&search=MacBook&product_id=43
- list:
  - listitem:
    - link "MacBook":
      - /url: http://localhost:8080/opencart/upload/image/cache/catalog/demo/macbook_1-500x500.jpg
      - img "MacBook"
  - listitem:
    - link "MacBook":
      - /url: http://localhost:8080/opencart/upload/image/cache/catalog/demo/macbook_5-500x500.jpg
      - img "MacBook"
  - listitem:
    - link "MacBook":
      - /url: http://localhost:8080/opencart/upload/image/cache/catalog/demo/macbook_4-500x500.jpg
      - img "MacBook"
  - listitem:
    - link "MacBook":
      - /url: http://localhost:8080/opencart/upload/image/cache/catalog/demo/macbook_2-500x500.jpg
      - img "MacBook"
  - listitem:
    - link "MacBook":
      - /url: http://localhost:8080/opencart/upload/image/cache/catalog/demo/macbook_3-500x500.jpg
      - img "MacBook"
- list:
  - listitem:
    - link "Description":
      - /url: "#tab-description"
  - listitem:
    - link "Specification":
      - /url: "#tab-specification"
  - listitem:
    - link "Reviews (0)":
      - /url: "#tab-review"
- paragraph: Intel Core 2 Duo processor
- paragraph: Powered by an Intel Core 2 Duo processor at speeds up to 2.16GHz, the new MacBook is the fastest ever.
- paragraph: 1GB memory, larger hard drives
- paragraph: The new MacBook now comes with 1GB of memory standard and larger hard drives for the entire line perfect for running more of your favorite applications and storing growing media collections.
- paragraph: Sleek, 1.08-inch-thin design
- paragraph: MacBook makes it easy to hit the road thanks to its tough polycarbonate case, built-in wireless technologies, and innovative MagSafe Power Adapter that releases automatically if someone accidentally trips on the cord.
- paragraph: Built-in iSight camera
- paragraph: Right out of the box, you can have a video chat with friends or family,2 record a video at your desk, or take fun pictures with Photo Booth
- button ""
- button ""
- heading "MacBook" [level=1]
- list:
  - listitem:
    - text: "Brand:"
    - link "Apple":
      - /url: http://localhost:8080/opencart/upload/index.php?route=product/manufacturer/info&manufacturer_id=8
  - listitem: "Product Code: Product 16"
  - listitem: "Reward Points: 600"
  - listitem: "Availability: In Stock"
- list:
  - listitem:
    - heading "$602.00" [level=2]
  - listitem: "Ex Tax: $500.00"
- text: Qty
- textbox "Qty": "2"
- button "Add to Cart"
- paragraph:
  - text:     
  - link "0 reviews":
    - /url: ""
  - text: /
  - link "Write a review":
    - /url: ""
- contentinfo:
  - heading "Information" [level=5]
  - list:
    - listitem:
      - link "About Us":
        - /url: http://localhost:8080/opencart/upload/index.php?route=information/information&information_id=4
    - listitem:
      - link "Delivery Information":
        - /url: http://localhost:8080/opencart/upload/index.php?route=information/information&information_id=6
    - listitem:
      - link "Privacy Policy":
        - /url: http://localhost:8080/opencart/upload/index.php?route=information/information&information_id=3
    - listitem:
      - link "Terms & Conditions":
        - /url: http://localhost:8080/opencart/upload/index.php?route=information/information&information_id=5
  - heading "Customer Service" [level=5]
  - list:
    - listitem:
      - link "Contact Us":
        - /url: http://localhost:8080/opencart/upload/index.php?route=information/contact
    - listitem:
      - link "Returns":
        - /url: http://localhost:8080/opencart/upload/index.php?route=account/return/add
    - listitem:
      - link "Site Map":
        - /url: http://localhost:8080/opencart/upload/index.php?route=information/sitemap
  - heading "Extras" [level=5]
  - list:
    - listitem:
      - link "Brands":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/manufacturer
    - listitem:
      - link "Gift Certificates":
        - /url: http://localhost:8080/opencart/upload/index.php?route=account/voucher
    - listitem:
      - link "Affiliate":
        - /url: http://localhost:8080/opencart/upload/index.php?route=affiliate/login
    - listitem:
      - link "Specials":
        - /url: http://localhost:8080/opencart/upload/index.php?route=product/special
  - heading "My Account" [level=5]
  - list:
    - listitem:
      - link "My Account":
        - /url: http://localhost:8080/opencart/upload/index.php?route=account/account
    - listitem:
      - link "Order History":
        - /url: http://localhost:8080/opencart/upload/index.php?route=account/order
    - listitem:
      - link "Wish List":
        - /url: http://localhost:8080/opencart/upload/index.php?route=account/wishlist
    - listitem:
      - link "Newsletter":
        - /url: http://localhost:8080/opencart/upload/index.php?route=account/newsletter
  - separator
  - paragraph:
    - text: Powered By
    - link "OpenCart":
      - /url: http://www.opencart.com
    - text: Your Store © 2026
```

# Test source

```ts
  1   | import { randomUUID } from "node:crypto";
  2   | import { test, expect } from "../../fixtures/pageFixtures";
  3   | import { Helper } from "../../utils/helper";
  4   | import { RandomDataUtil } from "../../utils/dataGenerator";
  5   | 
  6   | test("complete customer shopping journey @master @sanity @regression @web", async ({
  7   |   page,
  8   |   homePage,
  9   |   registerPage,
  10  |   loginPage,
  11  |   myAccountPage,
  12  |   logoutPage,
  13  |   searchResultsPage,
  14  |   productPage,
  15  |   cartPage,
  16  | }) => {
  17  |   const generatedEmail = RandomDataUtil.getEmail();
  18  |   const customer = {
  19  |     firstName: RandomDataUtil.getFirstName(),
  20  |     lastName: RandomDataUtil.getLastName(),
  21  |     email: generatedEmail.replace("@", `.${randomUUID()}@`),
  22  |     telephone: RandomDataUtil.getPhoneNumber(),
  23  |     password: RandomDataUtil.getPassword(16),
  24  |   };
  25  |   const product = Helper.getProductDetails();
  26  |   const requestedQuantity = "2";
  27  |   const expectedCartTotal = `$${(
  28  |     Helper.convertPriceToNumber(product.totalPrice) * Number(requestedQuantity)
  29  |   ).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  30  |   const browserErrors: string[] = [];
  31  | 
  32  |   page.on("pageerror", (error) => browserErrors.push(error.message));
  33  |   page.on("console", (message) => {
  34  |     if (message.type() === "error") {
  35  |       browserErrors.push(message.text());
  36  |     }
  37  |   });
  38  | 
  39  |   await test.step("1) Open the application", async () => {
  40  |     await expect(page).toHaveTitle("Your Store");
  41  |   });
  42  | 
  43  |   await test.step("2) Register a new customer with unique data", async () => {
  44  |     await homePage.openRegistration();
  45  |     expect(await registerPage.isRegistrationPageVisible()).toBeTruthy();
  46  |     await registerPage.completeRegistration(customer);
  47  |   });
  48  | 
  49  |   await test.step("3) Verify successful registration", async () => {
  50  |     await expect(page).toHaveTitle("Your Account Has Been Created!");
  51  |     await expect(
  52  |       page.getByRole("heading", { name: "Your Account Has Been Created!", exact: true }),
  53  |     ).toBeVisible();
  54  |     expect(await myAccountPage.isLogoutAvailable()).toBeTruthy();
  55  |   });
  56  | 
  57  |   await test.step("4) Log out", async () => {
  58  |     await myAccountPage.logout();
  59  |     expect(await logoutPage.isLogoutConfirmationVisible()).toBeTruthy();
  60  |     await logoutPage.continueToStore();
  61  |   });
  62  | 
  63  |   await test.step("5) Log in with the newly created credentials", async () => {
  64  |     await homePage.openLogin();
  65  |     expect(await loginPage.isLoginPageVisible()).toBeTruthy();
  66  |     await loginPage.login(customer.email, customer.password);
  67  |   });
  68  | 
  69  |   await test.step("6) Verify successful authentication", async () => {
  70  |     await expect(page).toHaveURL(/route=account\/account/);
  71  |     expect(await myAccountPage.isDashboardVisible()).toBeTruthy();
  72  |   });
  73  | 
  74  |   await test.step("7) Search for the known product", async () => {
  75  |     await homePage.searchFor(product.productName);
  76  |     expect(await searchResultsPage.areResultsVisible(product.productName)).toBeTruthy();
  77  |   });
  78  | 
  79  |   await test.step("8) Open the product details page", async () => {
  80  |     await searchResultsPage.openProduct(product.productName);
  81  |     expect(await productPage.areProductDetailsVisible(product.productName)).toBeTruthy();
  82  |     expect(await productPage.getDisplayedPrice()).toBe(product.totalPrice);
  83  |   });
  84  | 
  85  |   await test.step("9) Add the product to the cart", async () => {
  86  |     await productPage.addToCart(requestedQuantity);
> 87  |     await expect(productPage.getAddToCartConfirmation()).toBeVisible();
      |                                                          ^ Error: expect(locator).toBeVisible() failed
  88  |   });
  89  | 
  90  |   await test.step("10) Open the shopping cart", async () => {
  91  |     await productPage.openShoppingCart();
  92  |     await expect(page).toHaveTitle("Shopping Cart");
  93  |   });
  94  | 
  95  |   await test.step("11) Verify the correct product", async () => {
  96  |     expect(await cartPage.isProductPresent(product.productName)).toBeTruthy();
  97  |   });
  98  | 
  99  |   await test.step("12) Verify the quantity", async () => {
  100 |     expect(await cartPage.getProductQuantity(product.productName)).toBe(requestedQuantity);
  101 |   });
  102 | 
  103 |   await test.step("13) Verify the product price", async () => {
  104 |     expect(await cartPage.getProductUnitPrice(product.productName)).toBe(product.totalPrice);
  105 |     expect(await cartPage.getProductLineTotal(product.productName)).toBe(expectedCartTotal);
  106 |   });
  107 | 
  108 |   await test.step("14) Verify the applicable cart total", async () => {
  109 |     expect(await cartPage.getCartTotal()).toBe(expectedCartTotal);
  110 |   });
  111 | 
  112 |   await test.step("15) Verify the journey finishes without errors", async () => {
  113 |     expect(browserErrors).toEqual([]);
  114 |   });
  115 | 
  116 |   console.log("✅ Customer registration, re-login, search, and cart validation completed.");
  117 | });
  118 | 
```