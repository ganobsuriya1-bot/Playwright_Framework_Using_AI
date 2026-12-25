# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\end-to-end-shopping-journey.spec.ts >> complete customer shopping journey @master @sanity @regression @web
- Location: tests\web\end-to-end-shopping-journey.spec.ts:6:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "$1,204.00"
Received: "$1,000.00"
```

# Page snapshot

```yaml
- generic [active] [ref=f9e1]:
  - navigation [ref=f9e2]:
    - generic [ref=f9e3]:
      - button "$ Currency " [ref=f9e7] [cursor=pointer]:
        - strong [ref=f9e8]: $
        - text: Currency
        - generic [ref=f9e9]: 
      - list [ref=f9e11]:
        - listitem [ref=f9e12]:
          - link "" [ref=f9e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f9e15]:
          - link " My Account" [ref=f9e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f9e17]: 
            - text: My Account
        - listitem [ref=f9e19]:
          - link " Wish List (0)" [ref=f9e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f9e21]: 
            - text: Wish List (0)
        - listitem [ref=f9e22]:
          - link " Shopping Cart" [ref=f9e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f9e24]: 
            - text: Shopping Cart
        - listitem [ref=f9e25]:
          - link " Checkout" [ref=f9e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f9e27]: 
            - text: Checkout
  - banner [ref=f9e28]:
    - generic [ref=f9e30]:
      - link [ref=f9e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "Your Store" [ref=f9e34]
      - generic [ref=f9e36]:
        - textbox "Search" [ref=f9e37]
        - button "" [ref=f9e39] [cursor=pointer]
      - generic [ref=f9e42]:
        - button " 2 item(s) - $1,204.00" [ref=f9e43] [cursor=pointer]:
          - generic [ref=f9e44]: 
          - text: 2 item(s) - $1,204.00
        - text:   
  - navigation [ref=f9e46]:
    - generic: 
    - list [ref=f9e48]:
      - listitem [ref=f9e49]:
        - link "Desktops" [ref=f9e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f9e51]:
        - link "Laptops & Notebooks" [ref=f9e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f9e53]:
        - link "Components" [ref=f9e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f9e55]:
        - link "Tablets" [ref=f9e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f9e57]:
        - link "Software" [ref=f9e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f9e59]:
        - link "Phones & PDAs" [ref=f9e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f9e61]:
        - link "Cameras" [ref=f9e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f9e63]:
        - link "MP3 Players" [ref=f9e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f9e65]:
    - list [ref=f9e66]:
      - listitem [ref=f9e67]:
        - link "" [ref=f9e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f9e70]:
        - link "Shopping Cart" [ref=f9e71] [cursor=pointer]:
          - /url: index.php?route=checkout/cart
    - generic [ref=f9e73]:
      - heading "Shopping Cart (0.00kg)" [level=1] [ref=f9e74]
      - table [ref=f9e77]:
        - rowgroup [ref=f9e78]:
          - row [ref=f9e79]:
            - cell "Image" [ref=f9e80]
            - cell "Product Name" [ref=f9e81]
            - cell "Model" [ref=f9e82]
            - cell "Quantity" [ref=f9e83]
            - cell "Unit Price" [ref=f9e84]
            - cell "Total" [ref=f9e85]
        - rowgroup [ref=f9e86]:
          - row [ref=f9e87]:
            - cell [ref=f9e88]:
              - link [ref=f9e89] [cursor=pointer]:
                - /url: index.php?route=product/product&product_id=43
                - img "MacBook" [ref=f9e90]
            - cell [ref=f9e91]:
              - link "MacBook" [ref=f9e92] [cursor=pointer]:
                - /url: index.php?route=product/product&product_id=43
              - text: "Reward Points: 1200"
            - cell "Product 16" [ref=f9e93]
            - cell [ref=f9e94]:
              - generic [ref=f9e95]:
                - textbox [ref=f9e96]: "2"
                - generic [ref=f9e97]:
                  - button "" [ref=f9e98] [cursor=pointer]
                  - button "" [ref=f9e100] [cursor=pointer]
            - cell "$602.00" [ref=f9e102]
            - cell "$1,204.00" [ref=f9e103]
      - heading "What would you like to do next?" [level=2] [ref=f9e104]
      - paragraph [ref=f9e105]: Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.
      - generic [ref=f9e106]:
        - heading [level=4] [ref=f9e109]:
          - link "Use Coupon Code " [ref=f9e110] [cursor=pointer]:
            - /url: "#collapse-coupon"
            - text: Use Coupon Code
            - generic [ref=f9e111]: 
        - heading [level=4] [ref=f9e114]:
          - link "Use Gift Certificate " [ref=f9e115] [cursor=pointer]:
            - /url: "#collapse-voucher"
            - text: Use Gift Certificate
            - generic [ref=f9e116]: 
      - table [ref=f9e119]:
        - rowgroup [ref=f9e120]:
          - row [ref=f9e121]:
            - cell [ref=f9e122]:
              - strong [ref=f9e123]: "Sub-Total:"
            - cell "$1,000.00" [ref=f9e124]
          - row [ref=f9e125]:
            - cell [ref=f9e126]:
              - strong [ref=f9e127]: "Eco Tax (-2.00):"
            - cell "$4.00" [ref=f9e128]
          - row [ref=f9e129]:
            - cell [ref=f9e130]:
              - strong [ref=f9e131]: "VAT (20%):"
            - cell "$200.00" [ref=f9e132]
          - row [ref=f9e133]:
            - cell [ref=f9e134]:
              - strong [ref=f9e135]: "Total:"
            - cell "$1,204.00" [ref=f9e136]
      - generic [ref=f9e137]:
        - link "Continue Shopping" [ref=f9e139] [cursor=pointer]:
          - /url: index.php?route=common/home
        - link "Checkout" [ref=f9e141] [cursor=pointer]:
          - /url: index.php?route=checkout/checkout
  - contentinfo [ref=f9e142]:
    - generic [ref=f9e143]:
      - generic [ref=f9e144]:
        - generic [ref=f9e145]:
          - heading "Information" [level=5] [ref=f9e146]
          - list [ref=f9e147]:
            - listitem [ref=f9e148]:
              - link "About Us" [ref=f9e149] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f9e150]:
              - link "Delivery Information" [ref=f9e151] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f9e152]:
              - link "Privacy Policy" [ref=f9e153] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f9e154]:
              - link "Terms & Conditions" [ref=f9e155] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f9e156]:
          - heading "Customer Service" [level=5] [ref=f9e157]
          - list [ref=f9e158]:
            - listitem [ref=f9e159]:
              - link "Contact Us" [ref=f9e160] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f9e161]:
              - link "Returns" [ref=f9e162] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f9e163]:
              - link "Site Map" [ref=f9e164] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f9e165]:
          - heading "Extras" [level=5] [ref=f9e166]
          - list [ref=f9e167]:
            - listitem [ref=f9e168]:
              - link "Brands" [ref=f9e169] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f9e170]:
              - link "Gift Certificates" [ref=f9e171] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f9e172]:
              - link "Affiliate" [ref=f9e173] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f9e174]:
              - link "Specials" [ref=f9e175] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f9e176]:
          - heading "My Account" [level=5] [ref=f9e177]
          - list [ref=f9e178]:
            - listitem [ref=f9e179]:
              - link "My Account" [ref=f9e180] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f9e181]:
              - link "Order History" [ref=f9e182] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f9e183]:
              - link "Wish List" [ref=f9e184] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f9e185]:
              - link "Newsletter" [ref=f9e186] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f9e187]
      - paragraph [ref=f9e188]:
        - text: Powered By
        - link "OpenCart" [ref=f9e189] [cursor=pointer]:
          - /url: http://www.opencart.com/
        - text: Your Store © 2026
```

# Test source

```ts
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
> 109 |     expect(await cartPage.getCartTotal()).toBe(expectedCartTotal);
      |                                           ^ Error: expect(received).toBe(expected) // Object.is equality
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