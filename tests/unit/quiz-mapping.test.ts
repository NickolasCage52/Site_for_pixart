import { describe, it, expect } from "vitest";
import { getQuizRecommendation, type QuizAnswers } from "@/data/quiz-mapping";

describe("getQuizRecommendation", () => {
  it("recommends a retro lamp with dimmer for retro + adjustable + nightstand + mid budget", () => {
    const answers: QuizAnswers = {
      style: "retro",
      brightness: "adjustable",
      placement: "nightstand",
      budget: "mid",
      usbc: "no",
    };
    const result = getQuizRecommendation(answers);
    // Both Edison Classic and Mushroom 70's match retro+dimmer; score order depends on price/placement
    expect(result.product.tags).toContain("ретро");
    expect(result.product.tags).toContain("диммер");
    expect(result.bundle).not.toBeNull();
  });

  it("recommends Steampunk Tube for steampunk + ambient + desk + premium + yes usb-c", () => {
    const answers: QuizAnswers = {
      style: "steampunk",
      brightness: "ambient",
      placement: "desk",
      budget: "premium",
      usbc: "yes",
    };
    const result = getQuizRecommendation(answers);
    expect(result.product.id).toBe("lamp-steampunk-tube");
    expect(result.bundle).not.toBeNull();
    expect(result.bundle!.id).toBe("bundle-gift");
  });

  it("recommends Industrial Arm for industrial + reading + desk + budget", () => {
    const answers: QuizAnswers = {
      style: "industrial",
      brightness: "reading",
      placement: "desk",
      budget: "budget",
      usbc: "no",
    };
    const result = getQuizRecommendation(answers);
    expect(result.product.id).toBe("lamp-industrial-arm");
    expect(result.bundle!.id).toBe("bundle-workspace");
  });

  it("recommends artdeco product for artdeco style + premium budget", () => {
    const answers: QuizAnswers = {
      style: "artdeco",
      brightness: "ambient",
      placement: "shelf",
      budget: "premium",
      usbc: "nice",
    };
    const result = getQuizRecommendation(answers);
    expect(["lamp-tiffany-mini", "lamp-banker-green"]).toContain(result.product.id);
  });

  it("returns a reason string that mentions the product name", () => {
    const answers: QuizAnswers = {
      style: "retro",
      brightness: "ambient",
      placement: "desk",
      budget: "mid",
      usbc: "no",
    };
    const result = getQuizRecommendation(answers);
    expect(result.reason).toContain(result.product.name);
  });

  it("always returns a non-null product", () => {
    const answers: QuizAnswers = {
      style: "",
      brightness: "",
      placement: "",
      budget: "",
      usbc: "",
    };
    const result = getQuizRecommendation(answers);
    expect(result.product).toBeDefined();
    expect(result.product.id).toBeTruthy();
  });

  it("returns USB-C reason when usbc=yes and product has USB-C", () => {
    const answers: QuizAnswers = {
      style: "steampunk",
      brightness: "ambient",
      placement: "desk",
      budget: "premium",
      usbc: "yes",
    };
    const result = getQuizRecommendation(answers);
    if (result.product.tags.includes("USB-C")) {
      expect(result.reason).toContain("USB-C");
    }
  });
});
