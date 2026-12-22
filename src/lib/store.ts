import type { Category, Condition, Listing, ListingStatus } from "./types";

const DAY = 24 * 60 * 60 * 1000;

function daysAgo(n: number): string {
  return new Date(Date.now() - n * DAY).toISOString();
}

const seed: Listing[] = [
  {
    id: "l1",
    title: "MacBook Air M1 (2020) 8GB/256GB",
    description:
      "Lightly used MacBook Air with M1 chip. Battery cycle count 112, no scratches on screen. Comes with original charger and box. Selling because I upgraded to the Pro.",
    category: "electronics",
    condition: "like-new",
    price: 62000,
    currency: "INR",
    location: "Bengaluru",
    sellerName: "Ananya R.",
    sellerContact: "ananya.r@example.com",
    status: "available",
    postedAt: daysAgo(1),
    views: 184,
  },
  {
    id: "l2",
    title: "Solid oak study desk with drawers",
    description:
      "Sturdy oak desk, 120x60 cm, two drawers with smooth runners. A couple of tiny surface marks on the top edge (shown in photos). Pickup only.",
    category: "furniture",
    condition: "good",
    price: 8000,
    currency: "INR",
    location: "Pune",
    sellerName: "Rohit M.",
    sellerContact: "+91 98765 43210",
    status: "available",
    postedAt: daysAgo(3),
    views: 97,
  },
  {
    id: "l3",
    title: "Trek Marlin 5 mountain bike (size M)",
    description:
      "Ridden one season. New brake pads installed last month, tyres nearly new. Everything works perfectly — selling as I moved to a city apartment.",
    category: "sports",
    condition: "like-new",
    price: 22000,
    currency: "INR",
    location: "Mumbai",
    sellerName: "Karan S.",
    sellerContact: "karan.s@example.com",
    status: "available",
    postedAt: daysAgo(5),
    views: 243,
  },
  {
    id: "l4",
    title: "Kindle Paperwhite 11th gen",
    description:
      "Crisp display, no dead pixels, comes with a fabric cover. Battery still lasts weeks on a charge. Includes USB-C cable.",
    category: "electronics",
    condition: "good",
    price: 6500,
    currency: "INR",
    location: "Delhi",
    sellerName: "Meera T.",
    sellerContact: "meera.t@example.com",
    status: "available",
    postedAt: daysAgo(7),
    views: 156,
  },
  {
    id: "l5",
    title: "Vintage Levi's denim jacket, size L",
    description:
      "Classic 1990s Levi's trucker jacket in washed blue. Zero rips, hardware intact. Fits true to size.",
    category: "fashion",
    condition: "like-new",
    price: 2400,
    currency: "INR",
    location: "Hyderabad",
    sellerName: "Zoya K.",
    sellerContact: "zoya.k@example.com",
    status: "available",
    postedAt: daysAgo(9),
    views: 88,
  },
  {
    id: "l6",
    title: "Boxed board games bundle (7 games)",
    description:
      "Catan, Ticket to Ride, Azul, Carcassonne and three more. All pieces complete and verified, boxes in good shape. Great starter collection.",
    category: "toys",
    condition: "good",
    price: 4100,
    currency: "INR",
    location: "Chennai",
    sellerName: "Vikram P.",
    sellerContact: "+91 91234 56780",
    status: "available",
    postedAt: daysAgo(11),
    views: 64,
  },
  {
    id: "l7",
    title: "NEET & JEE reference book set (2023 eds.)",
    description:
      "28 books total — Physics, Chemistry, Biology and Maths reference sets. Light pencil marks in two volumes, otherwise clean.",
    category: "books",
    condition: "good",
    price: 3500,
    currency: "INR",
    location: "Lucknow",
    sellerName: "Aditya V.",
    sellerContact: "aditya.v@example.com",
    status: "available",
    postedAt: daysAgo(14),
    views: 51,
  },
  {
    id: "l8",
    title: "2-seater fabric sofa, charcoal grey",
    description:
      "Comfortable two-seater, about 3 years old. No stains or tears; cushions recently deep-cleaned. Legs unscrew for easy transport.",
    category: "furniture",
    condition: "fair",
    price: 6000,
    currency: "INR",
    location: "Bengaluru",
    sellerName: "Priya N.",
    sellerContact: "priya.n@example.com",
    status: "available",
    postedAt: daysAgo(16),
    views: 73,
  },
  {
    id: "l9",
    title: "Sony WH-1000XM4 headphones",
    description:
      "Industry-leading noise cancellation, ear pads replaced 4 months ago. Includes hard case. Sounds fantastic.",
    category: "electronics",
    condition: "good",
    price: 14500,
    currency: "INR",
    location: "Kolkata",
    sellerName: "Dev A.",
    sellerContact: "dev.a@example.com",
    status: "available",
    postedAt: daysAgo(18),
    views: 210,
  },
  {
    id: "l10",
    title: "Yoga mat + blocks + strap starter kit",
    description:
      "6mm TPE mat with carry strap, two foam blocks and a cotton strap. Only used a handful of times.",
    category: "sports",
    condition: "like-new",
    price: 1200,
    currency: "INR",
    location: "Goa",
    sellerName: "Sana F.",
    sellerContact: "sana.f@example.com",
    status: "available",
    postedAt: daysAgo(21),
    views: 42,
  },
  {
    id: "l11",
    title: "Wooden kids' kitchen playset",
    description:
      "Solid wood play kitchen with pots, pans and play food. Our kids have outgrown it. All doors and knobs work.",
    category: "toys",
    condition: "good",
    price: 2800,
    currency: "INR",
    location: "Jaipur",
    sellerName: "Neha B.",
    sellerContact: "+91 99887 76655",
    status: "available",
    postedAt: daysAgo(24),
    views: 38,
  },
  {
    id: "l12",
    title: "Gaming keyboard — mechanical, red switches",
    description:
      "Hot-swappable 87-key mechanical keyboard with PBT keycaps. One keycap has a small shine (photo 3). Full function.",
    category: "electronics",
    condition: "good",
    price: 3200,
    currency: "INR",
    location: "Ahmedabad",
    sellerName: "Farhan I.",
    sellerContact: "farhan.i@example.com",
    status: "sold",
    postedAt: daysAgo(26),
    views: 189,
  },
];

const store = new Map<string, Listing>(seed.map((l) => [l.id, l]));
let nextId = 100;

export interface ListingFilters {
  q?: string;
  category?: Category;
  condition?: Condition;
  maxPrice?: number;
  sort?: "newest" | "price-asc" | "price-desc" | "popular";
  includeSold?: boolean;
}

export function listListings(filters: ListingFilters = {}): Listing[] {
  let items = [...store.values()];
  if (!filters.includeSold) items = items.filter((l) => l.status === "available");
  if (filters.category) items = items.filter((l) => l.category === filters.category);
  if (filters.condition) items = items.filter((l) => l.condition === filters.condition);
  if (filters.maxPrice != null) items = items.filter((l) => l.price <= filters.maxPrice!);
  if (filters.q) {
    const q = filters.q.toLowerCase();
    items = items.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q)
    );
  }
  const sort = filters.sort ?? "newest";
  items.sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "popular":
        return b.views - a.views;
      default:
        return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
    }
  });
  return items;
}

export function getListing(id: string): Listing | undefined {
  return store.get(id);
}

export function incrementViews(id: string): void {
  const l = store.get(id);
  if (l) l.views += 1;
}

export function markSold(id: string): boolean {
  const l = store.get(id);
  if (!l || l.status === "sold") return false;
  l.status = "sold";
  return true;
}

export interface CreateListingData {
  title: string;
  description: string;
  category: Category;
  condition: Condition;
  price: number;
  currency: Listing["currency"];
  location: string;
  sellerName: string;
  sellerContact: string;
}

export function createListing(data: CreateListingData): Listing {
  const listing: Listing = {
    id: `l${nextId++}`,
    status: "available",
    postedAt: new Date().toISOString(),
    views: 0,
    ...data,
  };
  store.set(listing.id, listing);
  return listing;
}

export function categoryCounts(): Record<Category, number> {
  const counts = {} as Record<Category, number>;
  for (const l of store.values()) {
    if (l.status === "available") counts[l.category] = (counts[l.category] ?? 0) + 1;
  }
  return counts;
}

export function listingStatusOf(id: string): ListingStatus | undefined {
  return store.get(id)?.status;
}
