import { NextResponse } from "next/server";
import { createListing, listListings } from "@/lib/store";
import { validateListing } from "@/lib/validation";
import type { Category, Condition } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q") ?? undefined;
  const category = url.searchParams.get("category") as Category | null;
  const condition = url.searchParams.get("condition") as Condition | null;
  const maxPriceRaw = url.searchParams.get("maxPrice");
  const sort = url.searchParams.get("sort") as "newest" | "price-asc" | "price-desc" | "popular" | null;

  const listings = listListings({
    q,
    category: category ?? undefined,
    condition: condition ?? undefined,
    maxPrice: maxPriceRaw ? Number(maxPriceRaw) : undefined,
    sort: sort ?? undefined,
  });

  return NextResponse.json({ listings, count: listings.length });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validated = validateListing(body);
  if (!validated.ok) {
    return NextResponse.json({ errors: validated.errors }, { status: 422 });
  }

  const listing = createListing({
    ...validated.data,
    category: validated.data.category as Category,
    condition: validated.data.condition as Condition,
    currency: "INR",
  });
  return NextResponse.json({ listing }, { status: 201 });
}
