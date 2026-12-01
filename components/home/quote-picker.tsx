"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, CalendarCheck, Phone, Siren } from "lucide-react";
import { QUOTES, useQuote, type QuoteKind } from "@/components/home/quote-context";
import { BODY, DISPLAY, FLOAT_CARD, H3 } from "@/components/home/ui";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const TILES: { kind: QuoteKind; image: string; alt: string }[] = [
  { kind: "construction", image: "/images/home/patrol-suv.webp", alt: "Guardium patrol vehicle on a snowy site" },
  { kind: "residential", image: "/images/home/static-guards.webp", alt: "Guardium officers standing guard" },
  { kind: "event", image: "/images/home/event-staff.webp", alt: "Event staff with a radio at an outdoor event" },
  { kind: "commercial", image: "/images/home/fire-watch.webp", alt: "Guardium officers checking a commercial door" },
];

const STEP = "text-xs font-semibold uppercase tracking-[0.16em] text-primary";

/** Two taps from "what needs protecting" to a call or a pre-filled quote. */
export function QuotePicker() {
  const { requestQuote } = useQuote();
  const [kind, setKind] = useState<QuoteKind | null>(null);
  const [now, setNow] = useState(false);
  const chosen = kind ? QUOTES[kind] : null;

  return (
    <div className={cn(FLOAT_CARD, "p-6 text-night sm:p-8")}>
      <div className="flex min-h-11 items-center justify-between gap-3">
        <p className={STEP}>{chosen ? "Step 2 of 2" : "Step 1 of 2"}</p>
        {chosen && (
          <button
            type="button"
            onClick={() => {
              setKind(null);
              setNow(false);
            }}
            className="flex min-h-11 items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-night"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Change
          </button>
        )}
      </div>

      <div aria-live="polite">
        {!chosen ? (
          <>
            <h3 className={cn(H3, "mt-2")}>What needs protecting?</h3>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {TILES.map((t) => (
                <button
                  key={t.kind}
                  type="button"
                  onClick={() => {
                    setKind(t.kind);
                    setNow(false);
                  }}
                  className="group text-left focus-visible:outline-none"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-gray-200 group-focus-visible:ring-4 group-focus-visible:ring-primary/40">
                    <Image
                      src={t.image}
                      alt={t.alt}
                      fill
                      sizes="(min-width: 1024px) 240px, 45vw"
                      className={cn("object-cover transition-transform duration-500 motion-safe:group-hover:scale-105", t.kind === "event" && "object-top")}
                    />
                  </span>
                  <span className="mt-3 block text-sm font-semibold text-night group-hover:text-primary sm:text-base">
                    {QUOTES[t.kind].label}
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : !now ? (
          <>
            <h3 className={cn(H3, "mt-2")}>{chosen.label}. When do you need us?</h3>
            <div className="mt-6 grid gap-4">
              <button
                type="button"
                onClick={() => setNow(true)}
                className="flex items-center gap-5 rounded-xl bg-primary p-5 text-left text-white transition-colors hover:bg-primary-hover"
              >
                <Siren className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span>
                  <span className="block text-lg font-semibold">Tonight or this week</span>
                  <span className="block text-sm text-white/80">A break-in, an incident, or a gap in coverage</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => requestQuote(kind!)}
                className="flex items-center gap-5 rounded-xl p-5 text-left ring-1 ring-gray-200 transition-shadow hover:ring-2 hover:ring-primary"
              >
                <CalendarCheck className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="block text-lg font-semibold text-night">Planning ahead</span>
                  <span className="block text-sm text-gray-600">Send the details and we&apos;ll reply within one business day</span>
                </span>
              </button>
            </div>
          </>
        ) : (
          <>
            <h3 className={cn(H3, "mt-2")}>We&apos;re ready for your call.</h3>
            <p className={cn(BODY, "mt-3 text-gray-600")}>
              Have the site address handy, plus the days and hours you need covered. We answer 24/7.
            </p>
            <a
              href={site.phone.href}
              className="mt-6 flex items-center gap-5 rounded-xl bg-primary p-5 text-white transition-colors hover:bg-primary-hover"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-white/80">Call about {chosen.label.toLowerCase()} security</span>
                <span className={cn(DISPLAY, "block text-3xl font-extrabold tracking-[-0.03em]")}>{site.phone.display}</span>
              </span>
            </a>
            <button
              type="button"
              onClick={() => requestQuote(kind!)}
              className="mt-4 min-h-11 text-sm font-medium text-gray-600 underline-offset-4 hover:text-night hover:underline"
            >
              Can&apos;t talk? Send the details instead
            </button>
          </>
        )}
      </div>
    </div>
  );
}
