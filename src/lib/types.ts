export type Category =
  | "electronics"
  | "furniture"
  | "fashion"
  | "books"
  | "sports"
  | "toys";

export type Condition =
  | "like-new"
  | "good"
  | "fair"
  | "spare-parts";

export type ListingStatus = "available" | "sold";

export interface Listing {
  id: string;
  title: string;
  description: string;
  category: Category;
  condition: Condition;
  price: number;
  currency: "USD" | "EUR" | "GBP" | "INR";
  location: string;
  sellerName: string;
  sellerContact: string;
  status: ListingStatus;
  postedAt: string; // ISO date
  views: number;
}

export const CATEGORIES: { value: Category; label: string; emoji: string }[] = [
  { value: "electronics", label: "Electronics", emoji: "📱" },
  { value: "furniture", label: "Furniture", emoji: "🛋️" },
  { value: "fashion", label: "Fashion", emoji: "👕" },
  { value: "books", label: "Books", emoji: "📚" },
  { value: "sports", label: "Sports", emoji: "🏀" },
  { value: "toys", label: "Toys & Games", emoji: "🧸" },
];

export const CONDITIONS: { value: Condition; label: string }[] = [
  { value: "like-new", label: "Like new" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "spare-parts", label: "Spare parts / repair" },
];

export function categoryLabel(value: Category): string {
  return CATEGORIES.find((c) => c.value === value)?.label ?? value;
}

export function categoryEmoji(value: Category): string {
  return CATEGORIES.find((c) => c.value === value)?.emoji ?? "🏷️";
}

export function conditionLabel(value: Condition): string {
  return CONDITIONS.find((c) => c.value === value)?.label ?? value;
}
