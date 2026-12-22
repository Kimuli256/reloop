import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getListing, listListings } from "@/lib/store";
import { categoryEmoji, categoryLabel, conditionLabel } from "@/lib/types";
import { formatPrice, savingsLabel, timeAgo, slugify } from "@/lib/format";
import { ListingCard } from "@/components/ui/listing-card";
import { SellerActions } from "@/components/sections/seller-actions";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const id = slug.split("-")[0];
  const listing = getListing(id);
  if (!listing) return { title: "Listing not found" };
  return {
    title: listing.title,
    description: `${listing.title} — ${formatPrice(listing.price, listing.currency)}, condition: ${conditionLabel(listing.condition)}, ${listing.location}. On ReLoop.`,
  };
}

export default async function ListingDetail({ params }: Props) {
  const { slug } = await params;
  const id = slug.split("-")[0];
  const listing = getListing(id);
  if (!listing) notFound();

  const savings = savingsLabel(listing.price, listing.condition);
  const sold = listing.status === "sold";
  const related = listListings({ category: listing.category })
    .filter((l) => l.id !== listing.id)
    .slice(0, 3);

  return (
    <div className="container-page py-8">
      <nav className="mb-6 text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-emerald-700">Browse</Link>
        <span aria-hidden> / </span>
        <Link href={`/?category=${listing.category}`} className="hover:text-emerald-700">
          {categoryLabel(listing.category)}
        </Link>
        <span aria-hidden> / </span>
        <span className="text-slate-700">{listing.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <article>
          <div className="card grid h-72 place-items-center bg-gradient-to-br from-emerald-50 to-slate-100 text-7xl">
            <span aria-hidden>{categoryEmoji(listing.category)}</span>
          </div>
          <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {listing.title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
            <span>{timeAgo(listing.postedAt)}</span>
            <span aria-hidden>·</span>
            <span>📍 {listing.location}</span>
            <span aria-hidden>·</span>
            <span>👁 {listing.views} views</span>
          </div>
          <div className="mt-6">
            <h2 className="mb-2 font-semibold text-slate-900">Description</h2>
            <p className="whitespace-pre-line leading-relaxed text-slate-600">{listing.description}</p>
          </div>
        </article>

        <aside className="space-y-4">
          <div className="card p-5">
            <p className="text-3xl font-bold text-emerald-700">
              {formatPrice(listing.price, listing.currency)}
            </p>
            {savings && <p className="mt-1 text-sm font-medium text-emerald-600">{savings} vs new</p>}
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Condition</dt>
                <dd className="font-medium text-slate-800">{conditionLabel(listing.condition)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Status</dt>
                <dd className={`font-medium ${sold ? "text-rose-600" : "text-emerald-700"}`}>
                  {sold ? "Sold" : "Available"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Seller</dt>
                <dd className="font-medium text-slate-800">{listing.sellerName}</dd>
              </div>
            </dl>
            {sold ? (
              <p className="mt-4 rounded-lg bg-slate-100 p-3 text-center text-sm text-slate-500">
                This item has been sold.
              </p>
            ) : (
              <>
                <a href={`mailto:${listing.sellerContact}?subject=ReLoop: ${listing.title}`} className="btn-primary mt-4 w-full">
                  Contact seller
                </a>
                <p className="mt-2 text-center text-xs text-slate-400">{listing.sellerContact}</p>
                <div className="mt-4 border-t border-slate-100 pt-4">
                  <SellerActions listingId={listing.id} isSold={false} />
                </div>
              </>
            )}
          </div>

          <div className="card bg-emerald-50/60 p-5">
            <h2 className="text-sm font-semibold text-emerald-800">Safety tips</h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-emerald-900/80">
              <li>Meet in a public place during the day.</li>
              <li>Inspect the item before paying.</li>
              <li>Never share OTPs or bank details.</li>
            </ul>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-12" aria-label="Related listings">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">More in {categoryLabel(listing.category)}</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}

      <link rel="canonical" href={`/listings/${listing.id}-${slugify(listing.title)}`} />
    </div>
  );
}
