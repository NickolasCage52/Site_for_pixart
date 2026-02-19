import { test, expect } from "@playwright/test";

test.describe("Reduced motion", () => {
  test("candle animation disabled when prefers-reduced-motion is set", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    const canvas = page.locator("[data-testid='candle-background']");
    const motionState = await canvas.getAttribute("data-motion");
    expect(motionState).toBe("paused");
  });

  test("candle toggle button disables animation", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    const canvas = page.locator("[data-testid='candle-background']");
    await expect(canvas).toHaveAttribute("data-motion", "active");

    await page.locator("[data-testid='candle-toggle']").click();
    await page.waitForTimeout(500);

    await expect(canvas).toHaveAttribute("data-motion", "paused");
  });
});
