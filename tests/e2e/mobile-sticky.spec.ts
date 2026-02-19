import { test, expect } from "@playwright/test";

test.describe("Mobile sticky CTA", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
  });

  test("sticky bar appears after scroll on mobile viewport", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    await page.evaluate(() => window.scrollBy(0, 900));
    await page.waitForTimeout(800);

    const stickyBar = page.locator("[data-testid='sticky-cta']");
    await expect(stickyBar).toBeVisible({ timeout: 5000 });
  });

  test("'Подобрать' button scrolls to quiz", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    await page.evaluate(() => window.scrollBy(0, 900));
    await page.waitForTimeout(800);

    const quizBtn = page.locator("[data-testid='sticky-cta-quiz']");
    await expect(quizBtn).toBeVisible({ timeout: 5000 });
    await quizBtn.click();
    await page.waitForTimeout(1200);

    const quizBox = await page.locator("#quiz").boundingBox();
    expect(quizBox).not.toBeNull();
    expect(quizBox!.y).toBeLessThan(200);
  });
});
