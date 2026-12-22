import { describe, expect, it } from "vitest";
import {
  listListings,
  getListing,
  createListing,
  markSold,
  listingStatusOf,
} from "@/lib/store";

describe("listListings", () => {
  it("returns only available listings by default", () => {
    const items = listListings();
    expect(items.every((l) => l.status === "available")).toBe(true);
    expect(items.length).toBeGreaterThan(0);
  });

  it("sorts by price ascending", () => {
    const items = listListings({ sort: "price-asc" });
    const prices = items.map((l) => l.price);
    expect([...prices].sort((a, b) => a - b)).toEqual(prices);
  });

  it("filters by category and search query", () => {
    const items = listListings({ category: "electronics", q: "kindle" });
    expect(items).toHaveLength(1);
    expect(items[0].title).toMatch(/Kindle/i);
  });

  it("filters by max price", () => {
    const items = listListings({ maxPrice: 2500 });
    expect(items.every((l) => l.price <= 2500)).toBe(true);
  });

  it("can include sold items when requested", () => {
    const items = listListings({ includeSold: true });
    expect(items.some((l) => l.status === "sold")).toBe(true);
  });
});

describe("createListing & lifecycle", () => {
  it("creates a listing with defaults and fetches it by id", () => {
    const created = createListing({
      title: "Test vintage camera",
      description: "A fully working vintage film camera for testing purposes.",
      category: "electronics",
      condition: "good",
      price: 1999,
      currency: "INR",
      location: "Surat",
      sellerName: "Tester T.",
      sellerContact: "tester@example.com",
    });
    expect(created.status).toBe("available");
    expect(created.views).toBe(0);
    expect(getListing(created.id)).toEqual(created);
  });

  it("marks a listing sold exactly once", () => {
    const created = createListing({
      title: "Test one-use item",
      description: "An item used to verify the sold transition happens once only.",
      category: "books",
      condition: "fair",
      price: 300,
      currency: "INR",
      location: "Nagpur",
      sellerName: "Tester U.",
      sellerContact: "+91 90000 00000",
    });
    expect(markSold(created.id)).toBe(true);
    expect(listingStatusOf(created.id)).toBe("sold");
    expect(markSold(created.id)).toBe(false);
  });

  it("returns undefined for unknown ids", () => {
    expect(getListing("nope")).toBeUndefined();
  });
});
