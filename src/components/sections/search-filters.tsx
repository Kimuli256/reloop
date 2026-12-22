"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { CATEGORIES, CONDITIONS, type Category, type Condition } from "@/lib/types";

const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "popular", label: "Most viewed" },
] as const;

export function SearchFilters() {
  const router = useRouter();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [q, setQ] = useState(params.get("q") ?? "");

  function apply(next: Record<string, string | undefined>) {
    const sp = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(next)) {
      if (value === undefined || value === "") sp.delete(key);
      else sp.set(key, value);
    }
    startTransition(() => router.push(`/?${sp.toString()}`));
  }

  const activeCategory = params.get("category") ?? "";
  const activeCondition = params.get("condition") ?? "";
  const activeSort = params.get("sort") ?? "newest";
  const activeMaxPrice = params.get("maxPrice") ?? "";

  return (
    <div className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          apply({ q });
        }}
        className="flex gap-2"
        role="search"
      >
        <input
          className="input"
          type="search"
          placeholder="Search phones, desks, bikes…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search listings"
        />
        <button className="btn-primary shrink-0" type="submit">
          Search
        </button>
      </form>

      <div className="flex flex-wrap gap-2" aria-label="Filter by category">
        <button
          onClick={() => apply({ category: undefined })}
          className={`badge border ${activeCategory === "" ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            onClick={() => apply({ category: activeCategory === c.value ? undefined : (c.value as Category) })}
            className={`badge border ${activeCategory === c.value ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`}
          >
            <span aria-hidden>{c.emoji}</span> {c.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          className="input !w-auto"
          value={activeCondition}
          onChange={(e) => apply({ condition: (e.target.value || undefined) as Condition | undefined })}
          aria-label="Filter by condition"
        >
          <option value="">Any condition</option>
          {CONDITIONS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <select
          className="input !w-auto"
          value={activeMaxPrice}
          onChange={(e) => apply({ maxPrice: e.target.value || undefined })}
          aria-label="Filter by maximum price"
        >
          <option value="">Any price</option>
          <option value="2500">Under ₹2,500</option>
          <option value="7500">Under ₹7,500</option>
          <option value="15000">Under ₹15,000</option>
          <option value="50000">Under ₹50,000</option>
        </select>
        <select
          className="input !w-auto"
          value={activeSort}
          onChange={(e) => apply({ sort: e.target.value })}
          aria-label="Sort listings"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        {isPending && <span className="text-xs text-slate-400">Updating…</span>}
      </div>
    </div>
  );
}