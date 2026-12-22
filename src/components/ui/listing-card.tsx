import Link from "next/link";
import type { Listing } from "@/lib/types";
import { categoryEmoji, categoryLabel, conditionLabel } from "@/lib/types";
import { formatPrice, savingsLabel, timeAgo } from "@/lib/format";

export function ListingCard({ listing }: { listing: Listing }) {
  const savings = savingsLabel(listing.price, listing.condition);
  const sold = listing.status === "sold";
  return (
    <Link
      href={`/listings/${listing.id}`}
      className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative grid h-40 place-items-center bg-gradient-to-br from-emerald-50 to-slate-100 text-5xl">
        <span aria-hidden>{categoryEmoji(listing.category)}</span>
        {sold && (
          <span className="absolute inset-0 grid place-items-center bg-slate-900/55 text-sm font-bold uppercase tracking-widest text-white">
            Sold
          </span>
        )}
        {savings && !sold && (
          <span className="badge absolute left-3 top-3 bg-emerald-600 text-white">{savings}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="line-clamp-2 font-semibold leading-snug text-slate-900 group-hover:text-emerald-700">
          {listing.title}
        </h3>
        <p className="text-lg font-bold text-emerald-700">{formatPrice(listing.price, listing.currency)}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span className="badge bg-slate-100 text-slate-600">{categoryLabel(listing.category)}</span>
          <span>{conditionLabel(listing.condition)}</span>
          <span aria-hidden>·</span>
          <span>📍 {listing.location}</span>
          <span aria-hidden>·</span>
          <span>{timeAgo(listing.postedAt)}</span>
        </div>
      </div>
    </Link>
  );
}
