import { test, expect } from "@playwright/test";

test.describe("Anchor navigation", () => {
  test("clicking each nav link scrolls to correct section", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    const navLinks = [
      { href: "#usp", sectionId: "usp" },
      { href: "#products", sectionId: "products" },
      { href: "#bundles", sectionId: "bundles" },
      { href: "#quiz", sectionId: "quiz" },
      { href: "#reviews", sectionId: "reviews" },
      { href: "#faq", sectionId: "faq" },
    ];

    for (const { href, sectionId } of navLinks) {
      const link = page.locator(`nav a[href="${href}"]`).first();
      await link.click({ timeout: 5000 });
      await page.waitForTimeout(1000);

      const box = await page.locator(`#${sectionId}`).boundingBox();
      expect(box).not.toBeNull();
      // Section top should be near the viewport top (accounting for fixed nav ~64px)
      expect(box!.y).toBeLessThan(150);
    }
  });
});
