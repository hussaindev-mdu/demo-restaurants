/**
 * REVIEWS
 *
 * ⚠️ PLACEHOLDER REVIEWS — these are NOT real customer reviews.
 * Replace them with genuine reviews before launch (for example, copied with the
 * reviewer's permission from the café's Google reviews), keeping the reviewer's
 * name and source accurate.
 *
 * Never invent reviews or star ratings. This component intentionally shows no
 * star ratings; only add one if it is the reviewer's real rating.
 */

export type Review = {
  quote: string;
  name: string;
  /** Where the review came from, e.g. "Google review, March 2026". */
  source: string;
};

export const REVIEWS_ARE_PLACEHOLDER = true;

export const reviews: Review[] = [
  {
    quote: "PLACEHOLDER — Replace with a real customer review. Two or three sentences about the food or the experience work best.",
    name: "Customer name",
    source: "Google review",
  },
  {
    quote: "PLACEHOLDER — A second genuine review goes here, ideally one that mentions a specific dish.",
    name: "Customer name",
    source: "Google review",
  },
  {
    quote: "PLACEHOLDER — A third genuine review. Keep the reviewer's wording; trim only for length.",
    name: "Customer name",
    source: "Google review",
  },
];
