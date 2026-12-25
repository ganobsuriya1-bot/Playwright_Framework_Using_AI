import { test, expect } from "@playwright/test";
import Ajv from "ajv";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { expectIdsSorted, readApiSchema } from "./apiTestUtils";

dotenv.config();

const BASE_URL = (process.env.API_BASE_URL ?? Routes.BASE_URL).replace(/\/+$/, "");
const CART_ID = 1;
const USER_ID = 1;
const CART_LIMIT = 3;

type Cart = {
  id: number;
  userId: number;
  date: string;
  products: Array<{
    productId: number;
    quantity: number;
  }>;
};

const cartPayload = {
  userId: USER_ID,
  date: "2020-03-02",
  products: [{ productId: 1, quantity: 2 }],
};

test.describe("FakeStore Carts API Tests", () => {
  test("GET - All Carts @master @sanity @api", async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
    expect(response.status(), "The carts endpoint should return HTTP 200").toBe(200);

    const carts = (await response.json()) as Cart[];
    expect(Array.isArray(carts)).toBe(true);
    expect(carts.length, "At least one cart should be returned").toBeGreaterThan(0);
    for (const cart of carts) {
      expect(cart.id).toEqual(expect.any(Number));
      expect(cart.userId).toEqual(expect.any(Number));
      expect(Array.isArray(cart.products)).toBe(true);
    }
  });

  test("GET - Cart by ID @master @sanity @api", async ({ request }) => {
    const route = Routes.GET_CART_BY_ID.replace("{id}", String(CART_ID));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The cart endpoint should return HTTP 200").toBe(200);

    const cart = (await response.json()) as Cart;
    expect(cart.id, "The response should match the requested cart ID").toBe(CART_ID);
    expect(cart.userId).toEqual(expect.any(Number));
    expect(Array.isArray(cart.products)).toBe(true);
  });

  test("GET - Carts by Date Range @master @sanity @api", async ({ request }) => {
    const startDate = "2019-01-01";
    const endDate = "2021-12-31";
    const route = Routes.GET_CARTS_BY_DATE_RANGE
      .replace("{startdate}", encodeURIComponent(startDate))
      .replace("{enddate}", encodeURIComponent(endDate));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The date-filtered carts endpoint should return HTTP 200").toBe(200);

    const carts = (await response.json()) as Cart[];
    expect(Array.isArray(carts)).toBe(true);
    const startTimestamp = Date.parse(`${startDate}T00:00:00.000Z`);
    const endTimestamp = Date.parse(`${endDate}T23:59:59.999Z`);
    for (const cart of carts) {
      const cartTimestamp = Date.parse(cart.date);
      expect(Number.isNaN(cartTimestamp), `Cart ${cart.id} should have a valid date`).toBe(false);
      expect(cartTimestamp).toBeGreaterThanOrEqual(startTimestamp);
      expect(cartTimestamp).toBeLessThanOrEqual(endTimestamp);
    }
  });

  test("GET - Carts by User @master @sanity @api", async ({ request }) => {
    const route = Routes.GET_USER_CART.replace("{userId}", String(USER_ID));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The user's carts endpoint should return HTTP 200").toBe(200);

    const carts = (await response.json()) as Cart[];
    expect(Array.isArray(carts)).toBe(true);
    expect(carts.length, "The user should have at least one cart").toBeGreaterThan(0);
    expect(carts.every((cart) => cart.userId === USER_ID)).toBe(true);
  });

  test("GET - Carts with limit @master @sanity @api", async ({ request }) => {
    const route = Routes.GET_CARTS_WITH_LIMIT.replace("{limit}", String(CART_LIMIT));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The limited carts endpoint should return HTTP 200").toBe(200);

    const carts = (await response.json()) as Cart[];
    expect(Array.isArray(carts)).toBe(true);
    expect(carts.length, "The response count should match the requested limit").toBe(CART_LIMIT);
  });

  test("GET - Sort Carts in Both Directions @master @regression @api", async ({ request }) => {
    const ascendingRoute = Routes.GET_CARTS_SORTED.replace("{order}", "asc");
    const descendingRoute = Routes.GET_CARTS_SORTED.replace("{order}", "desc");
    const ascendingResponse = await request.get(`${BASE_URL}${ascendingRoute}`);
    const descendingResponse = await request.get(`${BASE_URL}${descendingRoute}`);

    expect(ascendingResponse.status(), "Ascending sort should return HTTP 200").toBe(200);
    expect(descendingResponse.status(), "Descending sort should return HTTP 200").toBe(200);

    const ascendingCarts = (await ascendingResponse.json()) as Cart[];
    const descendingCarts = (await descendingResponse.json()) as Cart[];
    expectIdsSorted(
      ascendingCarts.map((cart) => cart.id),
      "asc",
    );
    expectIdsSorted(
      descendingCarts.map((cart) => cart.id),
      "desc",
    );
  });

  test("POST - Create Cart @master @regression @api", async ({ request }) => {
    const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
      data: cartPayload,
    });
    expect(response.status(), "Creating a cart should return HTTP 201").toBe(201);

    const createdCart = (await response.json()) as Cart;
    console.log("Created Cart:", createdCart);
    expect(createdCart.id, "The created cart should have an ID").toEqual(expect.any(Number));
    expect(createdCart.userId).toBe(cartPayload.userId);
    expect(createdCart.products).toEqual(cartPayload.products);
  });

  test("PUT - Update Cart @master @regression @api", async ({ request }) => {
    const updatedCart = {
      ...cartPayload,
      products: [{ productId: 1, quantity: 3 }],
    };
    const route = Routes.UPDATE_CART.replace("{id}", String(CART_ID));
    const response = await request.put(`${BASE_URL}${route}`, { data: updatedCart });
    expect(response.status(), "Updating a cart should return HTTP 200").toBe(200);

    const responseBody = (await response.json()) as Partial<Cart>;
    console.timeLog("Updated Cart:", responseBody);
    expect(responseBody.id, "The response should match the requested cart ID").toBe(CART_ID);
    expect(responseBody.products).toEqual(updatedCart.products);
  });

  test("DELETE - Cart @master @regression @api", async ({ request }) => {
    const route = Routes.DELETE_CART.replace("{id}", String(CART_ID));
    const response = await request.delete(`${BASE_URL}${route}`);
    expect(response.status(), "Deleting a cart should return HTTP 200").toBe(200);

    const deletedCart = (await response.json()) as Cart;
    console.log("Deleted Cart:", deletedCart);
    expect(deletedCart.id, "The deleted cart response should contain its ID").toBe(CART_ID);
  });

  //AJV - Another Json Validator for schema validation
  test("GET - Cart Response Schema @master @regression @api", async ({ request }) => {
    const route = Routes.GET_CART_BY_ID.replace("{id}", String(CART_ID));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The cart endpoint should return HTTP 200").toBe(200);

    const cart = await response.json();
    const ajv = new Ajv();
    const validate = ajv.compile(readApiSchema("cart_api_schema.json"));
    const isValid = validate(cart);

    expect(isValid, ajv.errorsText(validate.errors)).toBe(true);
  });
});
