import { test, expect } from "@playwright/test";

test.describe("FAQ & Comparison", () => {
  test("FAQ accordion expands and collapses", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);
    await page.locator("#faq").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);

    const firstQuestion = page.locator("#faq button[aria-expanded]").first();
    await expect(firstQuestion).toBeVisible({ timeout: 5000 });
    await expect(firstQuestion).toHaveAttribute("aria-expanded", "false");

    await firstQuestion.click();
    await page.waitForTimeout(500);
    await expect(firstQuestion).toHaveAttribute("aria-expanded", "true");

    await firstQuestion.click();
    await page.waitForTimeout(500);
    await expect(firstQuestion).toHaveAttribute("aria-expanded", "false");
  });

  test("Comparison table is visible and scrollable on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);
    await page.locator("#comparison").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);

    const table = page.locator("#comparison table");
    await expect(table).toBeVisible({ timeout: 5000 });

    const scrollContainer = page.locator("#comparison .overflow-x-auto");
    await expect(scrollContainer).toBeAttached();
  });
});
