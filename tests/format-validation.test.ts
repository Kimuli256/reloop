import { describe, expect, it } from "vitest";
import { formatPrice, savingsLabel, slugify, timeAgo } from "@/lib/format";
import { validateListing } from "@/lib/validation";

describe("formatPrice", () => {
  it("formats INR with Indian grouping", () => {
    expect(formatPrice(62000, "INR")).toBe("₹62,000");
  });
  it("formats USD with symbols", () => {
    expect(formatPrice(120, "USD")).toBe("$120");
  });
});

describe("timeAgo", () => {
  const now = new Date("2026-12-22T12:00:00Z");
  it("returns just now for very recent", () => {
    expect(timeAgo(new Date(now.getTime() - 30_000).toISOString(), now)).toBe("just now");
  });
  it("returns hours", () => {
    expect(timeAgo(new Date(now.getTime() - 3 * 3_600_000).toISOString(), now)).toBe("3 hours ago");
  });
  it("returns yesterday for 1 day", () => {
    expect(timeAgo(new Date(now.getTime() - 24 * 3_600_000).toISOString(), now)).toBe("yesterday");
  });
});

describe("savingsLabel", () => {
  it("uses original price when provided", () => {
    expect(savingsLabel(6000, "good", 10000)).toBe("Save 40%");
  });
  it("estimates from condition when no original price", () => {
    expect(savingsLabel(5000, "like-new")).toMatch(/^Est\. save/);
  });
});

describe("slugify", () => {
  it("slugifies titles", () => {
    expect(slugify("MacBook Air M1 (2020)")).toBe("macbook-air-m1-2020");
  });
});

describe("validateListing", () => {
  const valid = {
    title: "Used wooden desk",
    description: "A sturdy study desk in good condition with two drawers included.",
    category: "furniture",
    condition: "good",
    price: 5000,
    location: "Pune",
    sellerName: "Rohit M.",
    sellerContact: "rohit@example.com",
  };

  it("accepts a valid payload", () => {
    expect(validateListing(valid).ok).toBe(true);
  });

  it("rejects short titles with a field error", () => {
    const result = validateListing({ ...valid, title: "ab" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.title).toBeTruthy();
  });

  it("rejects non-positive price", () => {
    const result = validateListing({ ...valid, price: 0 });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.price).toBeTruthy();
  });

  it("rejects unknown category", () => {
    const result = validateListing({ ...valid, category: "vehicles" });
    expect(result.ok).toBe(false);
  });
});
