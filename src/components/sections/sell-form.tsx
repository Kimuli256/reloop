"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CATEGORIES, CONDITIONS } from "@/lib/types";

interface FieldErrors {
  [key: string]: string;
}

export function SellForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setServerError(null);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 422) {
        const data = (await res.json()) as { errors: FieldErrors };
        setErrors(data.errors ?? {});
        return;
      }
      if (!res.ok) throw new Error();
      const { listing } = (await res.json()) as { listing: { id: string; title: string } };
      router.push(`/listings/${listing.id}`);
    } catch {
      setServerError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-6" noValidate>
      {serverError && (
        <p className="rounded-lg bg-rose-50 p-3 text-sm font-medium text-rose-700" role="alert">
          {serverError}
        </p>
      )}

      <div>
        <label htmlFor="title" className="label">Title</label>
        <input id="title" name="title" className="input" placeholder="e.g. MacBook Air M1, excellent condition" required />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="description" className="label">Description</label>
        <textarea
          id="description"
          name="description"
          rows={5}
          className="input"
          placeholder="Tell buyers about its age, usage, any scratches, and what's included…"
          required
        />
        {errors.description && <p className="field-error">{errors.description}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="label">Category</label>
          <select id="category" name="category" className="input" required>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          {errors.category && <p className="field-error">{errors.category}</p>}
        </div>
        <div>
          <label htmlFor="condition" className="label">Condition</label>
          <select id="condition" name="condition" className="input" required>
            {CONDITIONS.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          {errors.condition && <p className="field-error">{errors.condition}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="price" className="label">Price (₹)</label>
          <input id="price" name="price" type="number" min={1} className="input" placeholder="6500" required />
          {errors.price && <p className="field-error">{errors.price}</p>}
        </div>
        <div>
          <label htmlFor="location" className="label">Your city / area</label>
          <input id="location" name="location" className="input" placeholder="e.g. Bengaluru" required />
          {errors.location && <p className="field-error">{errors.location}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sellerName" className="label">Your name</label>
          <input id="sellerName" name="sellerName" className="input" placeholder="e.g. Ananya R." required />
          {errors.sellerName && <p className="field-error">{errors.sellerName}</p>}
        </div>
        <div>
          <label htmlFor="sellerContact" className="label">Email or phone</label>
          <input id="sellerContact" name="sellerContact" className="input" placeholder="you@example.com" required />
          {errors.sellerContact && <p className="field-error">{errors.sellerContact}</p>}
        </div>
      </div>

      <button type="submit" className="btn-primary w-full" disabled={submitting}>
        {submitting ? "Publishing…" : "Publish listing"}
      </button>
      <p className="text-center text-xs text-slate-400">
        By publishing you agree to keep listings honest and respond to buyers politely.
      </p>
    </form>
  );
}