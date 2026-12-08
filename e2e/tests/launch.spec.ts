import { expect, test } from "@playwright/test";

test("hands off from splash to auth actions", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("splash-screen").or(page.getByTestId("auth-destination"))).toBeVisible();
  await expect(page.getByTestId("auth-destination")).toBeVisible();
  await expect(page.getByTestId("auth-google")).toBeVisible();
  await expect(page.getByTestId("auth-guest")).toBeVisible();
});

test("guest continues to settings", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("auth-guest")).toBeVisible();
  await page.getByTestId("auth-guest").click();
  await expect(page.getByTestId("settings-destination")).toBeVisible();
  await expect(page.getByTestId("settings-cloud-sync")).toBeVisible();
});

test("guest can toggle local memory", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("auth-guest").click();
  const toggle = page.getByTestId("settings-local-memory");
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(toggle).toBeVisible();
});