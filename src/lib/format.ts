import type { Condition } from "./types";

/** Human-readable price, e.g. 1499 -> "₹1,499" / "$149.90" depending on currency. */
export function formatPrice(amount: number, currency: string): string {
  const symbols: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    INR: "₹",
  };
  const symbol = symbols[currency] ?? currency + " ";
  const formatted =
    currency === "INR"
      ? amount.toLocaleString("en-IN")
      : amount.toLocaleString("en-US");
  return `${symbol}${formatted}`;
}

/** Relative age like "2 days ago", "3 weeks ago". */
export function timeAgo(isoDate: string, now: Date = new Date()): string {
  const posted = new Date(isoDate).getTime();
  const diffMs = Math.max(0, now.getTime() - posted);
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 60) return minutes <= 1 ? "just now" : `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return days === 1 ? "yesterday" : `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
  const months = Math.floor(days / 30);
  return months <= 1 ? "1 month ago" : `${months} months ago`;
}

/** Savings label vs original price, e.g. "Save 40%". */
export function savingsLabel(
  price: number,
  condition: Condition,
  originalPrice?: number
): string | null {
  if (originalPrice && originalPrice > price) {
    const pct = Math.round(((originalPrice - price) / originalPrice) * 100);
    return `Save ${pct}%`;
  }
  const defaultDiscount: Partial<Record<Condition, number>> = {
    "like-new": 0.55,
    good: 0.4,
    fair: 0.25,
    "spare-parts": 0.1,
  };
  const d = defaultDiscount[condition];
  if (!d) return null;
  const estOriginal = Math.round(price / (1 - d));
  const pct = Math.round(((estOriginal - price) / estOriginal) * 100);
  return `Est. save ${pct}%`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
