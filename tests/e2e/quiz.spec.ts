import { test, expect } from "@playwright/test";

test.describe("Quiz flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);
    await page.locator("#quiz").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
  });

  test("happy path: complete quiz, get recommendation, submit form, see success", async ({
    page,
  }) => {
    const startBtn = page.locator("[data-testid='quiz-start']");
    await expect(startBtn).toBeVisible({ timeout: 5000 });
    await startBtn.click();
    await page.waitForTimeout(500);

    const stepAnswers = ["retro", "adjustable", "nightstand", "mid", "no"];
    for (let i = 0; i < stepAnswers.length; i++) {
      const option = page.locator(
        `[data-testid='quiz-option-${stepAnswers[i]}']`
      );
      await expect(option).toBeVisible({ timeout: 5000 });
      await option.click();
      await page.waitForTimeout(200);
      await page.locator("[data-testid='quiz-next']").click();
      await page.waitForTimeout(600);
    }

    const getOfferBtn = page.locator("[data-testid='quiz-get-offer']");
    await expect(getOfferBtn).toBeVisible({ timeout: 5000 });
    await getOfferBtn.click();
    await page.waitForTimeout(500);

    await expect(
      page.locator("[data-testid='quiz-lead-form']")
    ).toBeVisible();

    await page.locator("[data-testid='lead-form-name']").fill("Тест Тестович");
    await page
      .locator("[data-testid='lead-form-phone']")
      .fill("+7 999 123-45-67");
    await page
      .locator("[data-testid='lead-form-email']")
      .fill("test@example.com");
    await page.locator("[data-testid='lead-form-submit']").click();

    await expect(page.locator("[data-testid='quiz-success']")).toBeVisible({
      timeout: 10000,
    });
  });

  test("validation: cannot advance without selecting an option", async ({
    page,
  }) => {
    const startBtn = page.locator("[data-testid='quiz-start']");
    await expect(startBtn).toBeVisible({ timeout: 5000 });
    await startBtn.click();
    await page.waitForTimeout(500);

    const nextBtn = page.locator("[data-testid='quiz-next']");
    await expect(nextBtn).toBeDisabled();
  });

  test("back button navigates to previous step", async ({ page }) => {
    const startBtn = page.locator("[data-testid='quiz-start']");
    await expect(startBtn).toBeVisible({ timeout: 5000 });
    await startBtn.click();
    await page.waitForTimeout(500);

    await page.locator("[data-testid='quiz-option-retro']").click();
    await page.locator("[data-testid='quiz-next']").click();
    await page.waitForTimeout(600);

    await expect(
      page.locator("[data-testid='quiz-option-ambient']")
    ).toBeVisible();

    await page.locator("[data-testid='quiz-back']").click();
    await page.waitForTimeout(600);

    await expect(
      page.locator("[data-testid='quiz-option-retro']")
    ).toBeVisible();
  });

  test("lead form validation shows errors for empty required fields", async ({
    page,
  }) => {
    const startBtn = page.locator("[data-testid='quiz-start']");
    await expect(startBtn).toBeVisible({ timeout: 5000 });
    await startBtn.click();
    await page.waitForTimeout(500);

    const stepAnswers = ["retro", "adjustable", "nightstand", "mid", "no"];
    for (let i = 0; i < stepAnswers.length; i++) {
      await page
        .locator(`[data-testid='quiz-option-${stepAnswers[i]}']`)
        .click();
      await page.waitForTimeout(200);
      await page.locator("[data-testid='quiz-next']").click();
      await page.waitForTimeout(600);
    }

    await page.locator("[data-testid='quiz-get-offer']").click();
    await page.waitForTimeout(500);

    await page.locator("[data-testid='lead-form-submit']").click();
    await page.waitForTimeout(500);

    await expect(page.getByText("Введите имя")).toBeVisible();
    await expect(page.getByText("Введите телефон")).toBeVisible();
  });
});
