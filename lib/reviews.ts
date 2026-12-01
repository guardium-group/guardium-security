/**
 * Real Google reviews only, copied from the Google Business Profile (site.googleReviewsUrl) with the
 * reviewer's name exactly as Google shows it. Never write or edit review text here.
 * While this list is empty the Reviews section shows only the link to Google.
 */
export type Review = {
  /** Reviewer name as shown on Google. */
  name: string;
  /** Star rating given on Google (1-5). */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Review text, verbatim. */
  text: string;
  /** Optional context line, e.g. "Property manager" or the review month. */
  role?: string;
};

export const reviews: Review[] = [];
