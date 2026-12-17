import { test, expect } from "@playwright/test";

test("redirige /admin a /login sin cookie HttpOnly y no expone tokens en localStorage", async ({ page }) => {
  await page.route("**/api/v1/auth/profile*", (route) =>
    route.fulfill({ status: 401, json: { error: "No autenticado" } }),
  );

  await page.goto("/admin");
  await expect(page).toHaveURL(/\/login/);

  const storageKeys = await page.evaluate(() => Object.keys(window.localStorage));
  expect(storageKeys).not.toContain("jwt_token");
  expect(storageKeys).not.toContain("token");
  expect(storageKeys).not.toContain("refresh_token");
});
