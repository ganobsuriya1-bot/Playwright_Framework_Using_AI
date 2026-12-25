import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";

dotenv.config();

const BASE_URL = (process.env.API_BASE_URL ?? Routes.BASE_URL).replace(/\/+$/, "");

test.describe("FakeStore Authentication API Tests", () => {
  test("POST - Login with valid credentials @master @sanity @api", async ({ request }) => {
    const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
      data: {
        username: "johnd",
        password: "m38rmF$",
      },
    });

    expect(response.status(), "A valid login should be accepted").toBe(201);

    const responseBody = await response.json();
    expect(responseBody).toEqual(
      expect.objectContaining({
        token: expect.any(String),
      }),
    );
    console.log("Auth token:", responseBody.token.trim());
    expect(responseBody.token.trim(), "The authentication token should not be empty").not.toBe("");
  });

  test("POST - Login with invalid credentials @master @regression @api", async ({ request }) => {
    await test.step("1) Attempt to log in with invalid credentials", async()=>{
      const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
      data: {
        username: "invalid-test-user",
        password: "invalid-test-password",
      },
      });

      expect(response.status(), "Invalid credentials should be rejected").toBe(401);
      expect(await response.text()).toBe("username or password is incorrect");
      console.log("Response body for invalid login attempt:", await response.text());
    });
    
  });
});

//npx playwright test --project=chromium --grep="@api" --workers=1 --reporter=line