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
- generic [active] [ref=f8e1]:
  - navigation [ref=f8e2]:
    - generic [ref=f8e3]:
      - button "$ Currency " [ref=f8e7] [cursor=pointer]:
        - strong [ref=f8e8]: $
        - text: Currency
        - generic [ref=f8e9]: 
      - list [ref=f8e11]:
        - listitem [ref=f8e12]:
          - link "" [ref=f8e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f8e15]:
          - link " My Account" [ref=f8e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f8e17]: 
            - text: My Account
        - listitem [ref=f8e19]:
          - link " Wish List (0)" [ref=f8e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f8e21]: 
            - text: Wish List (0)
        - listitem [ref=f8e22]:
          - link " Shopping Cart" [ref=f8e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f8e24]: 
            - text: Shopping Cart
        - listitem [ref=f8e25]:
          - link " Checkout" [ref=f8e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f8e27]: 
            - text: Checkout
  - banner [ref=f8e28]:
    - generic [ref=f8e30]:
      - link [ref=f8e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "Your Store" [ref=f8e34]
      - generic [ref=f8e36]:
        - textbox "Search" [ref=f8e37]: MacBook
        - button "" [ref=f8e39] [cursor=pointer]
      - generic [ref=f8e42]:
        - button " 2 item(s) - $1,204.00" [ref=f8e43] [cursor=pointer]:
          - generic [ref=f8e44]:
            - generic [ref=f8e45]: 
            - text: 2 item(s) - $1,204.00
        - text:   
  - navigation [ref=f8e47]:
    - generic: 
    - list [ref=f8e49]:
      - listitem [ref=f8e50]:
        - link "Desktops" [ref=f8e51] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f8e52]:
        - link "Laptops & Notebooks" [ref=f8e53] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f8e54]:
        - link "Components" [ref=f8e55] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f8e56]:
        - link "Tablets" [ref=f8e57] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f8e58]:
        - link "Software" [ref=f8e59] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f8e60]:
        - link "Phones & PDAs" [ref=f8e61] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f8e62]:
        - link "Cameras" [ref=f8e63] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f8e64]:
        - link "MP3 Players" [ref=f8e65] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f8e66]:
    - list [ref=f8e67]:
      - listitem [ref=f8e68]:
        - link "" [ref=f8e69] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f8e71]:
        - link "Search" [ref=f8e72] [cursor=pointer]:
          - /url: index.php?route=product/search&search=MacBook
      - listitem [ref=f8e73]:
        - link "MacBook" [ref=f8e74] [cursor=pointer]:
          - /url: index.php?route=product/product&search=MacBook&product_id=43
    - generic [ref=f8e75]:
      - text: "Success: You have added"
      - link "MacBook" [ref=f8e76] [cursor=pointer]:
        - /url: index.php?route=product/product&product_id=43
      - text: to your
      - link "shopping cart" [ref=f8e77] [cursor=pointer]:
        - /url: index.php?route=checkout/cart
      - text: "!"
      - button "×" [ref=f8e78] [cursor=pointer]
    - generic [ref=f8e81]:
      - generic [ref=f8e82]:
        - list [ref=f8e83]:
          - listitem [ref=f8e84]:
            - link [ref=f8e85] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_1-500x500.jpg
              - img "MacBook" [ref=f8e86]
          - listitem [ref=f8e87]:
            - link [ref=f8e88] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_5-500x500.jpg
              - img "MacBook" [ref=f8e89]
          - listitem [ref=f8e90]:
            - link [ref=f8e91] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_4-500x500.jpg
              - img "MacBook" [ref=f8e92]
          - listitem [ref=f8e93]:
            - link [ref=f8e94] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_2-500x500.jpg
              - img "MacBook" [ref=f8e95]
          - listitem [ref=f8e96]:
            - link [ref=f8e97] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_3-500x500.jpg
              - img "MacBook" [ref=f8e98]
        - list [ref=f8e99]:
          - listitem [ref=f8e100]:
            - link "Description" [ref=f8e101]:
              - /url: "#tab-description"
          - listitem [ref=f8e102]:
            - link "Specification" [ref=f8e103] [cursor=pointer]:
              - /url: "#tab-specification"
          - listitem [ref=f8e104]:
            - link "Reviews (0)" [ref=f8e105] [cursor=pointer]:
              - /url: "#tab-review"
        - generic [ref=f8e106]:
          - generic [ref=f8e108]:
            - paragraph [ref=f8e109]: Intel Core 2 Duo processor
            - paragraph [ref=f8e110]: Powered by an Intel Core 2 Duo processor at speeds up to 2.16GHz, the new MacBook is the fastest ever.
            - paragraph [ref=f8e111]: 1GB memory, larger hard drives
            - paragraph [ref=f8e112]: The new MacBook now comes with 1GB of memory standard and larger hard drives for the entire line perfect for running more of your favorite applications and storing growing media collections.
            - paragraph [ref=f8e113]: Sleek, 1.08-inch-thin design
            - paragraph [ref=f8e114]: MacBook makes it easy to hit the road thanks to its tough polycarbonate case, built-in wireless technologies, and innovative MagSafe Power Adapter that releases automatically if someone accidentally trips on the cord.
            - paragraph [ref=f8e115]: Built-in iSight camera
            - paragraph [ref=f8e116]: Right out of the box, you can have a video chat with friends or family,2 record a video at your desk, or take fun pictures with Photo Booth
          - text: "* * *"
      - generic [ref=f8e117]:
        - generic [ref=f8e118]:
          - button "" [ref=f8e119] [cursor=pointer]
          - button "" [ref=f8e121] [cursor=pointer]
        - heading "MacBook" [level=1] [ref=f8e123]
        - list [ref=f8e124]:
          - listitem [ref=f8e125]:
            - text: "Brand:"
            - link "Apple" [ref=f8e126] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=8
          - listitem [ref=f8e127]: "Product Code: Product 16"
          - listitem [ref=f8e128]: "Reward Points: 600"
          - listitem [ref=f8e129]: "Availability: In Stock"
        - list [ref=f8e130]:
          - listitem [ref=f8e131]:
            - heading "$602.00" [level=2] [ref=f8e132]
          - listitem [ref=f8e133]: "Ex Tax: $500.00"
        - generic [ref=f8e135]:
          - generic [ref=f8e136]: Qty
          - textbox "Qty" [ref=f8e137]: "2"
          - button "Add to Cart" [ref=f8e138] [cursor=pointer]
        - paragraph [ref=f8e140]:
          - generic [ref=f8e141]: 
          - generic [ref=f8e143]: 
          - generic [ref=f8e145]: 
          - generic [ref=f8e147]: 
          - generic [ref=f8e149]: 
          - link "0 reviews" [ref=f8e151] [cursor=pointer]:
            - /url: ""
          - text: /
          - link "Write a review" [ref=f8e152] [cursor=pointer]:
            - /url: ""
  - contentinfo [ref=f8e153]:
    - generic [ref=f8e154]:
      - generic [ref=f8e155]:
        - generic [ref=f8e156]:
          - heading "Information" [level=5] [ref=f8e157]
          - list [ref=f8e158]:
            - listitem [ref=f8e159]:
              - link "About Us" [ref=f8e160] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f8e161]:
              - link "Delivery Information" [ref=f8e162] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f8e163]:
              - link "Privacy Policy" [ref=f8e164] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f8e165]:
              - link "Terms & Conditions" [ref=f8e166] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f8e167]:
          - heading "Customer Service" [level=5] [ref=f8e168]
          - list [ref=f8e169]:
            - listitem [ref=f8e170]:
              - link "Contact Us" [ref=f8e171] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f8e172]:
              - link "Returns" [ref=f8e173] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f8e174]:
              - link "Site Map" [ref=f8e175] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f8e176]:
          - heading "Extras" [level=5] [ref=f8e177]
          - list [ref=f8e178]:
            - listitem [ref=f8e179]:
              - link "Brands" [ref=f8e180] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f8e181]:
              - link "Gift Certificates" [ref=f8e182] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f8e183]:
              - link "Affiliate" [ref=f8e184] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f8e185]:
              - link "Specials" [ref=f8e186] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f8e187]:
          - heading "My Account" [level=5] [ref=f8e188]
          - list [ref=f8e189]:
            - listitem [ref=f8e190]:
              - link "My Account" [ref=f8e191] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f8e192]:
              - link "Order History" [ref=f8e193] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f8e194]:
              - link "Wish List" [ref=f8e195] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f8e196]:
              - link "Newsletter" [ref=f8e197] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f8e198]
      - paragraph [ref=f8e199]:
        - text: Powered By
        - link "OpenCart" [ref=f8e200] [cursor=pointer]:
          - /url: http://www.opencart.com/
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
> 87  |     expect(await productPage.isAddToCartConfirmed()).toBeTruthy();
      |                                                      ^ Error: expect(received).toBeTruthy()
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