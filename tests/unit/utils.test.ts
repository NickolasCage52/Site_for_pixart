import { describe, it, expect, vi, beforeEach } from "vitest";
import { formatPrice, track, cn } from "@/lib/utils";

describe("formatPrice", () => {
  it("formats a number as Russian ruble currency", () => {
    const result = formatPrice(4990);
    expect(result).toContain("4");
    expect(result).toContain("990");
    expect(result).toContain("₽");
  });

  it("formats zero", () => {
    const result = formatPrice(0);
    expect(result).toContain("0");
    expect(result).toContain("₽");
  });

  it("formats large numbers with grouping", () => {
    const result = formatPrice(12980);
    expect(result).toContain("12");
    expect(result).toContain("980");
  });
});

describe("track", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("logs event name and payload to console", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    track("test_event", { foo: "bar" });
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("[Analytics] test_event", { foo: "bar" });
  });

  it("logs with undefined payload when none provided", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    track("simple_event");
    expect(spy).toHaveBeenCalledWith("[Analytics] simple_event", undefined);
  });
});

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2");
  });

  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "extra")).toBe("base extra");
  });

  it("deduplicates tailwind classes", () => {
    expect(cn("px-4", "px-6")).toBe("px-6");
  });
});
