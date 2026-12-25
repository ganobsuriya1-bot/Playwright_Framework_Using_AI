import { test, expect } from "@playwright/test";
import Ajv from "ajv";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { expectIdsSorted, readApiSchema } from "./apiTestUtils";

dotenv.config();

const BASE_URL = (process.env.API_BASE_URL ?? Routes.BASE_URL).replace(/\/+$/, "");
const USER_ID = 1;
const USER_LIMIT = 3;

type User = {
  id: number;
  email: string;
  username: string;
  password: string;
  name: {
    firstname: string;
    lastname: string;
  };
  address: {
    city: string;
    street: string;
    number: number;
    zipcode: string;
    geolocation: {
      lat: string;
      long: string;
    };
  };
  phone: string;
};

const userPayload: Omit<User, "id"> = {
  email: "playwright.api@example.com",
  username: "playwright-api-user",
  password: "PlaywrightTestPassword123",
  name: {
    firstname: "Playwright",
    lastname: "Tester",
  },
  address: {
    city: "Test City",
    street: "Test Street",
    number: 42,
    zipcode: "12345",
    geolocation: {
      lat: "0",
      long: "0",
    },
  },
  phone: "123-456-7890",
};

test.describe("FakeStore Users API Tests", () => {
  test("GET - All Users @master @sanity @api", async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
    expect(response.status(), "The users endpoint should return HTTP 200").toBe(200);

    const users = (await response.json()) as User[];
    expect(Array.isArray(users)).toBe(true);
    expect(users.length, "At least one user should be returned").toBeGreaterThan(0);
    for (const user of users) {
      expect(user.id).toEqual(expect.any(Number));
      expect(user.username).toEqual(expect.any(String));
      expect(user.email).toEqual(expect.any(String));
    }
  });

  test("GET - User by ID @master @sanity @api", async ({ request }) => {
    const route = Routes.GET_USER_BY_ID.replace("{id}", String(USER_ID));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The user endpoint should return HTTP 200").toBe(200);

    const user = (await response.json()) as User;
    expect(user.id, "The response should match the requested user ID").toBe(USER_ID);
    expect(user.email).toEqual(expect.any(String));
    expect(user.username).toEqual(expect.any(String));
    expect(user.name.firstname).toEqual(expect.any(String));
    expect(user.name.lastname).toEqual(expect.any(String));
  });

  test("GET - Users with limit @master @sanity @api", async ({ request }) => {
    const route = Routes.GET_USERS_WITH_LIMIT.replace("{limit}", String(USER_LIMIT));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The limited users endpoint should return HTTP 200").toBe(200);

    const users = (await response.json()) as User[];
    console.log("Users fetched with limit:", users);
    expect(Array.isArray(users)).toBe(true);
    expect(users.length, "The response count should match the requested limit").toBe(USER_LIMIT);
  });

  test("GET - Sort Users in Both Directions @master @regression @api", async ({ request }) => {
    const ascendingRoute = Routes.GET_USERS_SORTED.replace("{order}", "asc");
    const descendingRoute = Routes.GET_USERS_SORTED.replace("{order}", "desc");
    const ascendingResponse = await request.get(`${BASE_URL}${ascendingRoute}`);
    const descendingResponse = await request.get(`${BASE_URL}${descendingRoute}`);

    expect(ascendingResponse.status(), "Ascending sort should return HTTP 200").toBe(200);
    expect(descendingResponse.status(), "Descending sort should return HTTP 200").toBe(200);

    const ascendingUsers = (await ascendingResponse.json()) as User[];
    const descendingUsers = (await descendingResponse.json()) as User[];
    expectIdsSorted(
      ascendingUsers.map((user) => user.id),
      "asc",
    );
    console.log("Users sorted in ascending order:", ascendingUsers.map((user) => user.id));
    expectIdsSorted(
      descendingUsers.map((user) => user.id),
      "desc",
    );
    console.log("Users sorted in descending order:", descendingUsers.map((user) => user.id));
  });

  test("POST - Create User @master @regression @api", async ({ request }) => {
    const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
      data: userPayload,
    });
    expect(response.status(), "Creating a user should return HTTP 201").toBe(201);

    const createdUser = (await response.json()) as { id: number };
    const createdUser1 = (await response.json()) as User;
    console.log("Created user ID:", createdUser1);
    expect(createdUser.id, "The created user should have an ID").toEqual(expect.any(Number));
  });

  test("PUT - Update User @master @regression @api", async ({ request }) => {
    const updatedUser = {
      ...userPayload,
      username: "updated-playwright-api-user",
      email: "updated.playwright.api@example.com",
    };
    const route = Routes.UPDATE_USER.replace("{id}", String(USER_ID));
    const response = await request.put(`${BASE_URL}${route}`, { data: updatedUser });
    expect(response.status(), "Updating a user should return HTTP 200").toBe(200);

    const responseBody = (await response.json()) as Omit<User, "id">;
    console.log("Updated user response:", responseBody);
    expect(responseBody).toMatchObject(updatedUser);
  });

  test("DELETE - User @master @regression @api", async ({ request }) => {
    const route = Routes.DELETE_USER.replace("{id}", String(USER_ID));
    const response = await request.delete(`${BASE_URL}${route}`);
    expect(response.status(), "Deleting a user should return HTTP 200").toBe(200);

    const deletedUser = (await response.json()) as User;
    expect(deletedUser.id, "The deleted user response should contain its ID").toBe(USER_ID);
  });

  test("GET - User Response Schema @master @regression @api", async ({ request }) => {
    const route = Routes.GET_USER_BY_ID.replace("{id}", String(USER_ID));
    const response = await request.get(`${BASE_URL}${route}`);
    expect(response.status(), "The user endpoint should return HTTP 200").toBe(200);

    const user = await response.json();
    const ajv = new Ajv();
    const validate = ajv.compile(readApiSchema("user_api_schema.json"));
    const isValid = validate(user);

    expect(isValid, ajv.errorsText(validate.errors)).toBe(true);
  });
});
