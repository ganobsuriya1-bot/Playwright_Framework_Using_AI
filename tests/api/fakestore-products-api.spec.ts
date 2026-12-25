import { test, expect } from "@playwright/test";
import Ajv from "ajv"; //json schema validator
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { expectIdsSorted, readApiSchema } from "./apiTestUtils";

dotenv.config();

const BASE_URL = (process.env.API_BASE_URL ?? Routes.BASE_URL).replace(/\/+$/, "");
const PRODUCT_ID = 1;
const PRODUCT_LIMIT = 5;

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
};

test.describe("FakeStore Products API Tests", () => {
  test("GET - All Products @master @sanity @api", async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
    expect(response.status(), "The products endpoint should return HTTP 200").toBe(200);

    const products = (await response.json()) as Product[];
    expect(Array.isArray(products), "The response should be an array").toBe(true);
    expect(products.length, "At least one product should be returned").toBeGreaterThan(0);

    for (const product of products) {
      expect(product).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          title: expect.any(String),
          price: expect.any(Number),
          category: expect.any(String),
          image: expect.any(String),
        }),
      );
    }
  });

  test("GET - Product by ID @master @sanity @api", async ({ request }) => {
    const route = Routes.GET_PRODUCT_BY_ID.replace("{id}", String(PRODUCT_ID));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The product endpoint should return HTTP 200").toBe(200);

    const product = (await response.json()) as Product;
    expect(product.id, "The response should match the requested product ID").toBe(PRODUCT_ID);
    expect(product.title).toEqual(expect.any(String));
    expect(product.price).toEqual(expect.any(Number));
    expect(product.category).toEqual(expect.any(String));
    expect(product.image).toEqual(expect.any(String));
  });

  test("GET - Products with limit @master @sanity @api", async ({ request }) => {
    const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace("{limit}", String(PRODUCT_LIMIT));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The limited products endpoint should return HTTP 200").toBe(200);

    const products = (await response.json()) as Product[];
    console.log("Products returned:", products);
    expect(Array.isArray(products)).toBe(true);
    expect(products.length, "The response count should match the requested limit").toBe(
      PRODUCT_LIMIT,
    );
  });

  test("GET - Sort Products in Ascending Order @master @regression @api", async ({ request }) => {
    const route = Routes.GET_PRODUCTS_SORTED.replace("{order}", "asc");
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "Ascending sort should return HTTP 200").toBe(200);

    const products = (await response.json()) as Product[];
    expectIdsSorted(
      products.map((product) => product.id),
      "asc",
    );
    console.log("Products sorted in ascending order:", products.map((product) => product.id));
  });

  test("GET - Sort Products in Descending Order @master @regression @api", async ({ request }) => {
    const route = Routes.GET_PRODUCTS_SORTED.replace("{order}", "desc");
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "Descending sort should return HTTP 200").toBe(200);

    const products = (await response.json()) as Product[];
    expectIdsSorted(
      products.map((product) => product.id),
      "desc",
    );
    console.log("Products sorted in descending order:", products.map((product) => product.id));
  });

  test("GET - All Product Categories @master @sanity @api", async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);
    expect(response.status(), "The categories endpoint should return HTTP 200").toBe(200);

    const categories = (await response.json()) as string[];
    console.log("Categories returned:",categories);
    expect(Array.isArray(categories)).toBe(true);
    expect(categories.length, "At least one category should be returned").toBeGreaterThan(0);
    expect(categories.every((category) => typeof category === "string")).toBe(true);
  });

  test("GET - Products by Category @master @sanity @api", async ({ request }) => {
    const category = "electronics";
    const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace(
      "{category}",
      encodeURIComponent(category),
    );
    console.log(`Fetching products for category: ${category} using route: ${route}`);
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The category endpoint should return HTTP 200").toBe(200);

    const products = (await response.json()) as Product[];
    console.log(`Products returned for category ${category}:`, products);
    expect(Array.isArray(products)).toBe(true);
    expect(products.length, "The requested category should have products").toBeGreaterThan(0);
    expect(products.every((product) => product.category === category)).toBe(true);
  });

  test("POST - Create Product @master @regression @api", async ({ request }) => {
    const productPayload = {
      title: "Playwright API Test Product",
      price: 49.99,
      description: "A deterministic product payload for API testing.",
      image: "https://example.com/product.png",
      category: "electronics",
    };
    const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
      data: productPayload,
    });

    expect(response.status(), "Creating a product should return HTTP 201").toBe(201);
    const createdProduct = (await response.json()) as Product;
    console.log("Created product response:", createdProduct);
    expect(createdProduct.id, "The created product should have an ID").toEqual(expect.any(Number));
    expect(createdProduct).toMatchObject(productPayload);
  });

  test("PUT - Update Product @master @regression @api", async ({ request }) => {
    const updatedProduct = {
      title: "Updated Playwright API Test Product",
      price: 59.99,
      description: "Updated product information for API testing.",
      image: "https://example.com/updated-product.png",
      category: "electronics",
    };
    const route = Routes.UPDATE_PRODUCT.replace("{id}", String(PRODUCT_ID));
    const response = await request.put(`${BASE_URL}${route}`, { data: updatedProduct });

    expect(response.status(), "Updating a product should return HTTP 200").toBe(200);
    const responseBody = (await response.json()) as Product;
    console.log("Updated product response:", responseBody);
    expect(responseBody.id, "The response should match the requested product ID").toBe(PRODUCT_ID);
    expect(responseBody).toMatchObject(updatedProduct);
  });

  test("DELETE - Product @master @regression @api", async ({ request }) => {
    const route = Routes.DELETE_PRODUCT.replace("{id}", String(PRODUCT_ID));
    const response = await request.delete(`${BASE_URL}${route}`);

    expect(response.status(), "Deleting a product should return HTTP 200").toBe(200);
    const deletedProduct = (await response.json()) as Product;
    console.log("Deleted product response:", deletedProduct);
    expect(deletedProduct.id, "The deleted product response should contain its ID").toBe(
      PRODUCT_ID,
    );
  });

  test("GET - Product Response Schema @master @regression @api", async ({ request }) => {
    const route = Routes.GET_PRODUCT_BY_ID.replace("{id}", String(PRODUCT_ID));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The product endpoint should return HTTP 200").toBe(200);

    const product = await response.json();
    const ajv = new Ajv();
    const validate = ajv.compile(readApiSchema("product_api_schema.json"));
    const isValid = validate(product);

    expect(isValid, ajv.errorsText(validate.errors)).toBe(true);
  });
});
