"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { CONTENT_GAP, Mark, QUOTE, Section, SectionIntro, TextLink } from "@/components/home/ui";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");
const ROUND_BTN =
  "flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-gray-300 transition-colors hover:bg-night hover:text-white hover:ring-night focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 text-primary" aria-label={`${rating} out of 5 stars on Google`} role="img">
      {Array.from({ length: rating }, (_, s) => (
        <Star key={s} className="h-5 w-5 fill-current" aria-hidden="true" />
      ))}
    </div>
  );
}

export function Reviews() {
  const [i, setI] = useState(0);
  const go = (d: 1 | -1) => setI((x) => (x + d + reviews.length) % reviews.length);
  const googleLink = (
    <TextLink href={site.googleReviewsUrl} className="text-primary">
      Read our reviews on Google
    </TextLink>
  );

  return (
    <Section tone="light" labelledBy="reviews-heading">
      <SectionIntro
        id="reviews-heading"
        eyebrow={reviews.length ? "Google reviews" : "Client reviews"}
        title={<>Trusted where<br />it <Mark>counts.</Mark></>}
        lede={
          reviews.length
            ? "What site superintendents, event directors and property managers say about working with us."
            : "Read what our clients say about working with us on our Google Business Profile."
        }
      />

      {reviews.length === 0 ? (
        <div className={cn(CONTENT_GAP, "border-y border-gray-200 py-12")}>{googleLink}</div>
      ) : (
        <div className={cn(CONTENT_GAP, "border-y border-gray-200 py-12 lg:py-16")}>
          {/* Every review is in the HTML (inactive ones hidden) so crawlers read them all, not just the first. */}
          <div className="min-h-[22rem] sm:min-h-[14rem] lg:min-h-[12rem]" aria-live="polite">
            {reviews.map((r, idx) => (
              <figure key={r.name + idx} hidden={idx !== i} className="home-fade">
                <Stars rating={r.rating} />
                <blockquote className={cn(QUOTE, "mt-8 max-w-5xl text-night")}>&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary" aria-hidden="true">
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold text-night">{r.name}</span>
                    <span className="block text-sm text-gray-600">{r.role ?? "Google review"}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            {googleLink}
            {reviews.length > 1 && (
              <div className="flex items-center gap-6">
                <span className="font-mono text-sm tabular-nums text-gray-500">
                  {pad(i + 1)} / {pad(reviews.length)}
                </span>
                <div className="flex gap-3">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={ROUND_BTN}>
                    <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next review" className={ROUND_BTN}>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Section>
  );
}
