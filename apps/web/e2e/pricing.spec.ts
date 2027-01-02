import { test, expect } from "@playwright/test";

test.describe("Pricing page", () => {
  test.beforeEach(async ({ page }) => { await page.goto("/pricing"); });
  test("shows free account access and paid billing availability", async ({ page }) => {
    await expect(page.locator("#pricing h1")).toHaveText("Start with a free account");
    await expect(page.getByText("Paid subscriptions are not available yet.", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: /monthly|yearly|trial/i })).toHaveCount(0);
  });
  test("free account CTA links to sign-up", async ({ page }) => {
    await expect(page.locator("#pricing").getByRole("link", { name: "Create free account" })).toHaveAttribute("href", /\/sign-up/);
  });
  test("states the cost of each step and links to the quickstart", async ({ page }) => {
    await expect(page.locator("#pricing")).toContainText("Graspful costs $0 today");
    const costs = page.getByRole("region", { name: "What each step costs today" });
    await expect(costs.getByText("$0", { exact: true })).toHaveCount(3);
    await costs.getByRole("link", { name: "Draft a course with no account" }).click();
    await expect(page).toHaveURL(/\/docs\/quickstart/);
  });
  test("has page-specific meta title", async ({ page }) => { await expect(page).toHaveTitle(/pricing/i); });
});
