import { randomUUID } from "node:crypto";
import { test, expect } from "../../fixtures/pageFixtures";
import dotenv from "dotenv";
import type { RowDataPacket } from "mysql2/promise";
import { RandomDataUtil } from "../../utils/dataGenerator";
import { executeQuery } from "../../utils/dbClient";

dotenv.config();

const STOREFRONT_URL =
  process.env.WEB_APP_URL ?? "http://localhost:8080/opencart/upload/";
const ADMIN_URL = new URL(
  "admin/index.php",
  `${STOREFRONT_URL.replace(/\/+$/, "")}/`,
).toString();
const EXPECTED_CUSTOMER_STATUS = 1;

type CustomerRecord = RowDataPacket & {
  firstname: string;
  lastname: string;
  email: string;
  status: number;
  date_added: Date | string;
};

test("Register customer and verify in Admin and MySQL @master @regression @db", async ({
  page,
  homePage,
  registerPage,
  adminCustomerPage,
}) => {
  const adminUsername = process.env.ADMIN_USERNAME;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminUsername || !adminPassword) {
    throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD must be configured in the environment.");
  }

  const customer = {
    firstName: RandomDataUtil.getFirstName(),
    lastName: RandomDataUtil.getLastName(),
    email: RandomDataUtil.getEmail().replace("@", `.${randomUUID()}@`),
    telephone: RandomDataUtil.getPhoneNumber(),
    password: RandomDataUtil.getPassword(16),
  };

  try {
    await test.step("Register a unique customer through the storefront", async () => {
      await homePage.openRegistration();
      await expect(
        page.getByRole("heading", { name: "Register Account", exact: true }),
      ).toBeVisible();

      await registerPage.completeRegistration(customer);

      await expect(page).toHaveTitle("Your Account Has Been Created!");
      await expect(
        page.getByRole("heading", {
          name: "Your Account Has Been Created!",
          exact: true,
        }),
      ).toBeVisible();
    });

    await test.step("Find and validate the customer in the Admin Portal", async () => {
      await adminCustomerPage.open(ADMIN_URL);
      await adminCustomerPage.login(adminUsername, adminPassword);
      await adminCustomerPage.openCustomerList();

      const customerRow = await adminCustomerPage.searchCustomer(customer.email);
      await expect(customerRow).toContainText(customer.firstName);
      await expect(customerRow).toContainText(customer.lastName);
      await expect(customerRow).toContainText(customer.email);
      await expect(customerRow).toContainText("Enabled");

      await adminCustomerPage.openCustomerDetails(customerRow);
      await expect(adminCustomerPage.getFirstNameField()).toHaveValue(customer.firstName);
      await expect(adminCustomerPage.getLastNameField()).toHaveValue(customer.lastName);
      await expect(adminCustomerPage.getCustomerEmailField()).toHaveValue(customer.email);
      await expect(adminCustomerPage.getStatusField()).toHaveValue(
        String(EXPECTED_CUSTOMER_STATUS),
      );
    });

    await test.step("Verify the customer record in MySQL", async () => {
      const [rows] = await executeQuery<CustomerRecord[]>(
        `SELECT firstname, lastname, email, status, date_added
         FROM oc_customer
         WHERE email = ?`,
        [customer.email],
      );

      expect(rows, "Exactly one matching customer should exist in oc_customer").toHaveLength(1);
      const [record] = rows;
      expect(record.firstname).toBe(customer.firstName);
      expect(record.lastname).toBe(customer.lastName);
      expect(record.email).toBe(customer.email);
      expect(record.status).toBe(EXPECTED_CUSTOMER_STATUS);
      expect(record.date_added, "The customer record should have a date_added value").toBeTruthy();

      const dateAdded =
        record.date_added instanceof Date
          ? record.date_added.toISOString()
          : record.date_added;
      expect(Number.isNaN(Date.parse(dateAdded))).toBe(false);
    });
  } finally {
    await executeQuery("DELETE FROM oc_customer WHERE email = ?", [customer.email]);
  }
});
