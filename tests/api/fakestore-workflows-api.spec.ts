import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";

dotenv.config();

const BASE_URL = (process.env.API_BASE_URL ?? Routes.BASE_URL).replace(/\/+$/, "");

test.describe("FakeStore API CRUD Workflows", () => {
  test("Workflow - Create, Update, and Delete Product @master @regression @api", async ({request}) => {
    const productPayload = {
      title: "Workflow Playwright API Product",
      price: 29.99,
      description: "A deterministic product for the CRUD workflow.",
      image: "https://example.com/workflow-product.png",
      category: "electronics",
    };
    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
      data: productPayload,
    });
    expect(createResponse.status(), "Product creation should return HTTP 201").toBe(201);

    const createdProduct = (await createResponse.json()) as typeof productPayload & { id: number };
    expect(createdProduct.id, "The created product should have an ID").toEqual(expect.any(Number));

    const updatedPayload = {
      ...productPayload,
      title: "Updated Workflow Playwright API Product",
      price: 39.99,
    };
    const updateRoute = Routes.UPDATE_PRODUCT.replace("{id}", String(createdProduct.id));
    const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatedPayload,
    });
    expect(updateResponse.status(), "Product update should return HTTP 200").toBe(200);
    expect(await updateResponse.json()).toMatchObject({
      id: createdProduct.id,
      ...updatedPayload, //The ... is the object spread operator. It copies properties from updatedPayload into a new object. If a property already existed before the spread, the spread value overrides it
    });

    const deleteRoute = Routes.DELETE_PRODUCT.replace("{id}", String(createdProduct.id));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
    expect(deleteResponse.status(), "Product deletion should return HTTP 200").toBe(200);
  });

  test("Workflow - Create, Update, and Delete User @master @regression @api", async ({request}) => {
    const userPayload = {
      email: "workflow.user@example.com",
      username: "workflow-user",
      password: "WorkflowPassword123",
      name: {
        firstname: "Workflow",
        lastname: "User",
      },
      address: {
        city: "Test City",
        street: "Test Street",
        number: 24,
        zipcode: "54321",
        geolocation: {
          lat: "1",
          long: "2",
        },
      },
      phone: "555-0100",
    };
    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
      data: userPayload,
    });
    expect(createResponse.status(), "User creation should return HTTP 201").toBe(201);

    const createdUser = (await createResponse.json()) as { id: number };
    expect(createdUser.id, "The created user should have an ID").toEqual(expect.any(Number));

    const updatedPayload = {
      ...userPayload,
      username: "updated-workflow-user",
      email: "updated.workflow.user@example.com",
    };
    const updateRoute = Routes.UPDATE_USER.replace("{id}", String(createdUser.id));
    const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatedPayload,
    });
    expect(updateResponse.status(), "User update should return HTTP 200").toBe(200);
    expect(await updateResponse.json()).toMatchObject(updatedPayload);

    const deleteRoute = Routes.DELETE_USER.replace("{id}", String(createdUser.id));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
    expect(deleteResponse.status(), "User deletion should return HTTP 200").toBe(200);
  });

  test("Workflow - Create, Update, and Delete Cart @master @regression @api", async ({request}) => {
    const cartPayload = {
      userId: 1,
      date: "2020-03-02",
      products: [{ productId: 1, quantity: 2 }],
    };
    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
      data: cartPayload,
    });
    expect(createResponse.status(), "Cart creation should return HTTP 201").toBe(201);

    const createdCart = (await createResponse.json()) as typeof cartPayload & { id: number };
    expect(createdCart.id, "The created cart should have an ID").toEqual(expect.any(Number));
    expect(createdCart.userId).toBe(cartPayload.userId);
    expect(createdCart.products).toEqual(cartPayload.products);

    const updatedPayload = {
      ...cartPayload,
      products: [{ productId: 1, quantity: 4 }],
    };
    const updateRoute = Routes.UPDATE_CART.replace("{id}", String(createdCart.id));
    const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatedPayload,
    });
    expect(updateResponse.status(), "Cart update should return HTTP 200").toBe(200);
    expect(await updateResponse.json()).toMatchObject({
      id: createdCart.id,
      userId: cartPayload.userId,
      products: updatedPayload.products,
    });

    const deleteRoute = Routes.DELETE_CART.replace("{id}", String(createdCart.id));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
    expect(deleteResponse.status(), "Cart deletion should return HTTP 200").toBe(200);
  });
});
