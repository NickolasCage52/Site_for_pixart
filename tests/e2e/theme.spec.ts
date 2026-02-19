import { test, expect } from "@playwright/test";

test.describe("Theme system", () => {
  test("toggle to dark persists across reload", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);

    await expect(page.locator("html")).not.toHaveClass(/dark/);

    await page.locator("[data-testid='theme-toggle']").click();
    await page.waitForTimeout(500);
    await expect(page.locator("html")).toHaveClass(/dark/);

    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("switching theme changes CSS variables without layout shift", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);

    const heroBox = await page.locator("#hero").boundingBox();

    await page.locator("[data-testid='theme-toggle']").click();
    await page.waitForTimeout(600);

    const heroBoxAfter = await page.locator("#hero").boundingBox();
    expect(heroBox).not.toBeNull();
    expect(heroBoxAfter).not.toBeNull();
    expect(Math.abs(heroBox!.width - heroBoxAfter!.width)).toBeLessThan(2);
    expect(Math.abs(heroBox!.height - heroBoxAfter!.height)).toBeLessThan(2);
  });

  test("respects system dark preference on fresh load", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1000);
    await page.evaluate(() => localStorage.removeItem("pixart-theme"));
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);
    await expect(page.locator("html")).toHaveClass(/dark/);
  });
});
