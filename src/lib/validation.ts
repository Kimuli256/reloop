import { z } from "zod";
import { CATEGORIES, CONDITIONS } from "./types";

const categoryValues = CATEGORIES.map((c) => c.value) as [string, ...string[]];
const conditionValues = CONDITIONS.map((c) => c.value) as [string, ...string[]];

export const createListingSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(80),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(2000),
  category: z.enum(categoryValues),
  condition: z.enum(conditionValues),
  price: z.coerce
    .number()
    .int("Price must be a whole number")
    .positive("Price must be greater than zero")
    .max(10_000_000),
  location: z.string().trim().min(2, "Location is required").max(60),
  sellerName: z.string().trim().min(2, "Name is required").max(60),
  sellerContact: z
    .string()
    .trim()
    .min(5, "Email or phone is required")
    .max(80),
});

export type CreateListingInput = z.infer<typeof createListingSchema>;

export function validateListing(body: unknown):
  | { ok: true; data: CreateListingInput }
  | { ok: false; errors: Record<string, string> } {
  const result = createListingSchema.safeParse(body);
  if (result.success) return { ok: true, data: result.data };
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}
