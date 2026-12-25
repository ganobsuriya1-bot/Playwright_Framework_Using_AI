# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\end-to-end-shopping-journey.spec.ts >> complete customer shopping journey @master @sanity @regression @web
- Location: tests\web\end-to-end-shopping-journey.spec.ts:6:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e3]:
      - button "$ Currency " [ref=f1e7] [cursor=pointer]:
        - strong [ref=f1e8]: $
        - text: Currency
        - generic [ref=f1e9]: 
      - list [ref=f1e11]:
        - listitem [ref=f1e12]:
          - link "" [ref=f1e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f1e15]:
          - link " My Account" [ref=f1e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f1e17]: 
            - text: My Account
        - listitem [ref=f1e19]:
          - link " Wish List (0)" [ref=f1e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f1e21]: 
            - text: Wish List (0)
        - listitem [ref=f1e22]:
          - link " Shopping Cart" [ref=f1e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f1e24]: 
            - text: Shopping Cart
        - listitem [ref=f1e25]:
          - link " Checkout" [ref=f1e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f1e27]: 
            - text: Checkout
  - banner [ref=f1e28]:
    - generic [ref=f1e30]:
      - link [ref=f1e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "TheTestingAcademy eCommerce" [ref=f1e34]
      - generic [ref=f1e36]:
        - textbox "Search" [ref=f1e37]
        - button "" [ref=f1e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f1e43] [cursor=pointer]:
        - generic [ref=f1e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f1e46]:
    - generic: 
    - list [ref=f1e48]:
      - listitem [ref=f1e49]:
        - link "Desktops" [ref=f1e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f1e51]:
        - link "Laptops & Notebooks" [ref=f1e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f1e53]:
        - link "Components" [ref=f1e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f1e55]:
        - link "Tablets" [ref=f1e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f1e57]:
        - link "Software" [ref=f1e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f1e59]:
        - link "Phones & PDAs" [ref=f1e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f1e61]:
        - link "Cameras" [ref=f1e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f1e63]:
        - link "MP3 Players" [ref=f1e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f1e65]:
    - list [ref=f1e66]:
      - listitem [ref=f1e67]:
        - link "" [ref=f1e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f1e70]:
        - link "Account" [ref=f1e71] [cursor=pointer]:
          - /url: index.php?route=account/account
      - listitem [ref=f1e72]:
        - link "Register" [ref=f1e73] [cursor=pointer]:
          - /url: index.php?route=account/register
    - generic [ref=f1e74]:
      - generic [ref=f1e75]:
        - heading "Register Account" [level=1] [ref=f1e76]
        - paragraph [ref=f1e77]:
          - text: If you already have an account with us, please login at the
          - link "login page" [ref=f1e78] [cursor=pointer]:
            - /url: index.php?route=account/login
          - text: .
        - generic [ref=f1e79]:
          - group "Your Personal Details" [ref=f1e80]:
            - text: "*"
            - generic [ref=f1e82]:
              - generic [ref=f1e83]: "* First Name"
              - textbox "* First Name" [ref=f1e85]:
                - /placeholder: First Name
            - generic [ref=f1e86]:
              - generic [ref=f1e87]: "* Last Name"
              - textbox "* Last Name" [ref=f1e89]:
                - /placeholder: Last Name
            - generic [ref=f1e90]:
              - generic [ref=f1e91]: "* E-Mail"
              - textbox "* E-Mail" [ref=f1e93]:
                - /placeholder: E-Mail
            - generic [ref=f1e94]:
              - generic [ref=f1e95]: "* Telephone"
              - textbox "* Telephone" [ref=f1e97]:
                - /placeholder: Telephone
          - group "Your Password" [ref=f1e98]:
            - generic [ref=f1e100]:
              - generic [ref=f1e101]: "* Password"
              - textbox "* Password" [ref=f1e103]:
                - /placeholder: Password
            - generic [ref=f1e104]:
              - generic [ref=f1e105]: "* Password Confirm"
              - textbox "* Password Confirm" [ref=f1e107]:
                - /placeholder: Password Confirm
          - group "Newsletter" [ref=f1e108]:
            - generic [ref=f1e110]:
              - generic [ref=f1e111]: Subscribe
              - generic [ref=f1e112]:
                - generic [ref=f1e113] [cursor=pointer]:
                  - radio "Yes" [ref=f1e114]
                  - text: "Yes"
                - generic [ref=f1e115] [cursor=pointer]:
                  - radio "No" [checked] [ref=f1e116]
                  - text: "No"
          - generic [ref=f1e117]:
            - text: I have read and agree to the
            - link "Privacy Policy" [ref=f1e118] [cursor=pointer]:
              - /url: index.php?route=information/information/agree&information_id=3
            - checkbox [ref=f1e119]
            - button "Continue" [ref=f1e120] [cursor=pointer]
      - complementary [ref=f1e121]:
        - generic [ref=f1e122]:
          - link "Login" [ref=f1e123] [cursor=pointer]:
            - /url: index.php?route=account/login
          - link "Register" [ref=f1e124] [cursor=pointer]:
            - /url: index.php?route=account/register
          - link "Forgotten Password" [ref=f1e125] [cursor=pointer]:
            - /url: index.php?route=account/forgotten
          - link "My Account" [ref=f1e126] [cursor=pointer]:
            - /url: index.php?route=account/account
          - link "Address Book" [ref=f1e127] [cursor=pointer]:
            - /url: index.php?route=account/address
          - link "Wish List" [ref=f1e128] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
          - link "Order History" [ref=f1e129] [cursor=pointer]:
            - /url: index.php?route=account/order
          - link "Downloads" [ref=f1e130] [cursor=pointer]:
            - /url: index.php?route=account/download
          - link "Recurring payments" [ref=f1e131] [cursor=pointer]:
            - /url: index.php?route=account/recurring
          - link "Reward Points" [ref=f1e132] [cursor=pointer]:
            - /url: index.php?route=account/reward
          - link "Returns" [ref=f1e133] [cursor=pointer]:
            - /url: index.php?route=account/return
          - link "Transactions" [ref=f1e134] [cursor=pointer]:
            - /url: index.php?route=account/transaction
          - link "Newsletter" [ref=f1e135] [cursor=pointer]:
            - /url: index.php?route=account/newsletter
  - contentinfo [ref=f1e136]:
    - generic [ref=f1e137]:
      - generic [ref=f1e138]:
        - generic [ref=f1e139]:
          - heading "Information" [level=5] [ref=f1e140]
          - list [ref=f1e141]:
            - listitem [ref=f1e142]:
              - link "About Us" [ref=f1e143] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f1e144]:
              - link "Delivery Information" [ref=f1e145] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f1e146]:
              - link "Privacy Policy" [ref=f1e147] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f1e148]:
              - link "Terms & Conditions" [ref=f1e149] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f1e150]:
          - heading "Customer Service" [level=5] [ref=f1e151]
          - list [ref=f1e152]:
            - listitem [ref=f1e153]:
              - link "Contact Us" [ref=f1e154] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f1e155]:
              - link "Returns" [ref=f1e156] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f1e157]:
              - link "Site Map" [ref=f1e158] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f1e159]:
          - heading "Extras" [level=5] [ref=f1e160]
          - list [ref=f1e161]:
            - listitem [ref=f1e162]:
              - link "Brands" [ref=f1e163] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f1e164]:
              - link "Gift Certificates" [ref=f1e165] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f1e166]:
              - link "Affiliate" [ref=f1e167] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f1e168]:
              - link "Specials" [ref=f1e169] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f1e170]:
          - heading "My Account" [level=5] [ref=f1e171]
          - list [ref=f1e172]:
            - listitem [ref=f1e173]:
              - link "My Account" [ref=f1e174] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f1e175]:
              - link "Order History" [ref=f1e176] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f1e177]:
              - link "Wish List" [ref=f1e178] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f1e179]:
              - link "Newsletter" [ref=f1e180] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f1e181]
      - paragraph [ref=f1e182]:
        - text: Powered By
        - link "OpenCart" [ref=f1e183] [cursor=pointer]:
          - /url: http://www.opencart.com/
        - text: TheTestingAcademy eCommerce © 2026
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
> 45  |     expect(await registerPage.isRegistrationPageVisible()).toBeTruthy();
      |                                                            ^ Error: expect(received).toBeTruthy()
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
  87  |     await expect(productPage.getAddToCartConfirmation()).toBeVisible();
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
  119 | 
  120 | // npx playwright test ./tests/web/end-to-end-shopping-journey.spec.ts --project=chromium --headed  -> code to run in terminal.
```