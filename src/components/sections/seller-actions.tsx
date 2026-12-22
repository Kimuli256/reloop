"use client";

import { useState } from "react";

export function SellerActions({ listingId, isSold }: { listingId: string; isSold: boolean }) {
  const [sold, setSold] = useState(isSold);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function markSold() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/listings/${listingId}`, { method: "POST" });
      if (!res.ok) throw new Error();
      setSold(true);
    } catch {
      setError("Could not update. Try again.");
    } finally {
      setBusy(false);
    }
  }

  if (sold) return null;

  return (
    <div>
      <button onClick={markSold} disabled={busy} className="btn-secondary w-full">
        {busy ? "Updating…" : "I sold this item"}
      </button>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}