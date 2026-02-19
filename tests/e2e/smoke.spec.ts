import { test, expect } from "@playwright/test";

test.describe("Smoke tests", () => {
  test("homepage loads, hero visible, no console errors", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("#hero")).toBeVisible();
    await expect(page.locator("h1")).toBeVisible();

    const realErrors = consoleErrors.filter(
      (e) =>
        !e.includes("[Analytics]") &&
        !e.includes("Download the React DevTools") &&
        !e.includes("hydrat")
    );
    expect(realErrors).toHaveLength(0);
  });

  test("all major sections exist on the page", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);
    for (const id of [
      "hero",
      "usp",
      "products",
      "bundles",
      "quiz",
      "reviews",
      "comparison",
      "faq",
      "cta",
    ]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    await expect(page.locator("[data-testid='footer']")).toBeAttached();
  });

  test("product cards render from data", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.locator("#products").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    const cards = page.locator("[data-testid^='product-card-']");
    await expect(cards).toHaveCount(6);
  });

  test("bundle cards render", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.locator("#bundles").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    const cards = page.locator("[data-testid^='bundle-card-']");
    await expect(cards).toHaveCount(3);
  });

  test("featured product has bestseller badge", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.locator("#products").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    const featured = page.locator(
      "[data-testid='product-card-lamp-edison-classic']"
    );
    await expect(featured).toBeAttached();
    await expect(featured.getByText("Хит продаж")).toBeAttached();
  });
});
