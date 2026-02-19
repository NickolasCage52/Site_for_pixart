import { describe, it, expect } from "vitest";
import { products, bundles } from "@/data/products";

describe("products data", () => {
  it("has at least 3 products", () => {
    expect(products.length).toBeGreaterThanOrEqual(3);
  });

  it("every product has required fields", () => {
    for (const p of products) {
      expect(p.id).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.price).toBeGreaterThan(0);
      expect(p.description).toBeTruthy();
      expect(p.features.length).toBeGreaterThan(0);
      expect(p.image).toBeTruthy();
      expect(p.tags.length).toBeGreaterThan(0);
      expect(p.rating).toBeGreaterThanOrEqual(0);
      expect(p.rating).toBeLessThanOrEqual(5);
    }
  });

  it("has exactly one bestseller product", () => {
    const bestsellers = products.filter((p) => p.badge === "bestseller");
    expect(bestsellers.length).toBe(1);
  });

  it("oldPrice is greater than price when present", () => {
    for (const p of products) {
      if (p.oldPrice) {
        expect(p.oldPrice).toBeGreaterThan(p.price);
      }
    }
  });
});

describe("bundles data", () => {
  it("has at least 1 bundle", () => {
    expect(bundles.length).toBeGreaterThanOrEqual(1);
  });

  it("every bundle oldPrice is greater than price", () => {
    for (const b of bundles) {
      expect(b.oldPrice).toBeGreaterThan(b.price);
    }
  });

  it("every bundle has items", () => {
    for (const b of bundles) {
      expect(b.items.length).toBeGreaterThan(0);
    }
  });
});
