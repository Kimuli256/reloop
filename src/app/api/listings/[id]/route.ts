import { NextResponse } from "next/server";
import { getListing, incrementViews, listingStatusOf, markSold } from "@/lib/store";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;
  const listing = getListing(id);
  if (!listing) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }
  incrementViews(id);
  return NextResponse.json({ listing });
}

export async function POST(_request: Request, { params }: Params) {
  // Marks the listing as sold (used from the detail page by the seller).
  const { id } = await params;
  if (!listingStatusOf(id)) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }
  const ok = markSold(id);
  if (!ok) {
    return NextResponse.json({ error: "Listing already sold" }, { status: 409 });
  }
  return NextResponse.json({ ok: true });
}
