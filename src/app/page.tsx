import Link from "next/link";
import { Suspense } from "react";
import { listListings } from "@/lib/store";
import { CATEGORIES, type Category } from "@/lib/types";
import { ListingCard } from "@/components/ui/listing-card";
import { SearchFilters } from "@/components/sections/search-filters";
import type { Condition } from "@/lib/types";

interface HomeProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function FiltersFallback() {
  return <div className="h-36 animate-pulse rounded-xl bg-slate-100" />;
}

export default async function Home({ searchParams }: HomeProps) {
  const sp = await searchParams;
  const q = first(sp.q);
  const category = first(sp.category) as Category | undefined;
  const condition = first(sp.condition) as Condition | undefined;
  const maxPriceRaw = first(sp.maxPrice);
  const sort = first(sp.sort) as "newest" | "price-asc" | "price-desc" | "popular" | undefined;

  const listings = listListings({
    q,
    category,
    condition,
    maxPrice: maxPriceRaw ? Number(maxPriceRaw) : undefined,
    sort,
  });
  const counts = new Map<string, number>();
  for (const l of listListings()) counts.set(l.category, (counts.get(l.category) ?? 0) + 1);

  return (
    <div className="container-page py-8 sm:py-12">
      <section className="mb-10">
        <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Give things a{" "}
          <span className="text-emerald-600">second life</span>
        </h1>
        <p className="mt-2 max-w-xl text-slate-600">
          Buy and sell pre-loved electronics, furniture, fashion and more — right in your city.
        </p>
      </section>

      <Suspense fallback={<FiltersFallback />}>
        <SearchFilters />
      </Suspense>

      <div className="mt-8 grid gap-8 lg:grid-cols-[180px_1fr]">
        <aside className="hidden lg:block">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Categories</h2>
          <ul className="space-y-1.5">
            <li>
              <Link
                href="/"
                className={`block rounded-lg px-3 py-2 text-sm ${!category ? "bg-emerald-50 font-semibold text-emerald-700" : "text-slate-600 hover:bg-slate-100"}`}
              >
                All items
              </Link>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.value}>
                <Link
                  href={`/?category=${c.value}`}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${
                    category === c.value
                      ? "bg-emerald-50 font-semibold text-emerald-700"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <span>
                    <span aria-hidden className="mr-2">{c.emoji}</span>
                    {c.label}
                  </span>
                  <span className="text-xs text-slate-400">{counts.get(c.value) ?? 0}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <section aria-label="Listings">
          <p className="mb-4 text-sm text-slate-500" role="status">
            {listings.length} {listings.length === 1 ? "item" : "items"} found
            {q ? <> for “{q}”</> : null}
          </p>
          {listings.length === 0 ? (
            <div className="card p-10 text-center">
              <p className="text-4xl" aria-hidden>🔍</p>
              <h3 className="mt-3 font-semibold text-slate-900">Nothing matches yet</h3>
              <p className="mt-1 text-sm text-slate-500">
                Try a different search or{" "}
                <Link href="/sell" className="font-medium text-emerald-700 underline">
                  list your own item
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {listings.map((l) => (
                <ListingCard key={l.id} listing={l} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
