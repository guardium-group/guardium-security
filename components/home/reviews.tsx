import { Star } from "lucide-react";
import { H2, LABEL, Section, TextLink } from "@/components/home/ui";
import { reviews, type Review } from "@/lib/reviews";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

function ReviewCard({ review }: { review: Review }) {
  return (
    <li className="flex w-[min(100%,22rem)] shrink-0 snap-start flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-0.5 text-amber-600" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} className={cn("size-4", index < review.rating && "fill-current")} aria-hidden="true" />
          ))}
        </span>
        <span className="text-xs font-medium text-gray-600">Google review</span>
      </div>
      <blockquote className="grow text-sm leading-relaxed text-gray-700">{review.text}</blockquote>
      <div>
        <p className="text-sm font-semibold">{review.name}</p>
        {review.role && <p className="text-xs text-gray-600">{review.role}</p>}
      </div>
    </li>
  );
}

export function Reviews() {
  return (
    <Section tone="muted" id="reviews" labelledBy="reviews-heading" className="border-t border-gray-100">
      <div className="mx-auto max-w-2xl text-center">
        <p className={LABEL}>Google reviews</p>
        <h2 id="reviews-heading" className={cn(H2, "mt-3")}>What clients say about Guardium</h2>
      </div>
      {reviews.length > 0 && (
        <div role="region" aria-label="Scrollable Google reviews" tabIndex={0} className="mt-8 snap-x overflow-x-auto rounded-md p-1 pb-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <ul className="flex gap-4">
            {reviews.map((review, index) => <ReviewCard key={`${review.name}-${index}`} review={review} />)}
          </ul>
        </div>
      )}
      <div className="mt-8 text-center">
        <TextLink href={site.googleReviewsUrl} className="text-primary">Read our reviews on Google</TextLink>
      </div>
    </Section>
  );
}
