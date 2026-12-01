"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { QuoteFormValues } from "@/lib/schemas";
import { TEXT_LINK } from "@/components/home/ui";
import { cn } from "@/lib/utils";

type ServiceType = QuoteFormValues["serviceType"];

/** What a visitor can ask for a quote on. serviceType values match quoteFormSchema. */
export const QUOTES = {
  "static-guards": { label: "Static guards", serviceType: "static-guards", ask: "Site address and type:\nDays and hours of coverage:" },
  "mobile-patrol": { label: "Mobile patrols", serviceType: "mobile-patrol", ask: "Site address(es):\nPatrols per night you have in mind:" },
  "event-security": { label: "Event security", serviceType: "event-security", ask: "Event, venue and date:\nExpected guests (and is liquor served?):" },
  "fire-watch": { label: "Fire, flood & gas watches", serviceType: "fire-watch", ask: "Site address:\nWhich system is offline, and for how long:" },
  "private-protection": { label: "Private protection", serviceType: "private-protection", ask: "Who or what needs protecting:\nDates and locations:" },
  cctv: { label: "CCTV & access control", serviceType: "cctv", ask: "Site address:\nCameras, towers or access control you need:" },
  construction: { label: "Construction site", serviceType: "mobile-patrol", ask: "Site address and stage of build:\nWhen the site is unattended (nights, weekends):" },
  residential: { label: "Condo or residential", serviceType: "static-guards", ask: "Building address and number of units:\nWhat's been happening (break-ins, loitering, parking):" },
  event: { label: "An event", serviceType: "event-security", ask: "Event, venue and date:\nExpected guests (and is liquor served?):" },
  commercial: { label: "Commercial or retail", serviceType: "static-guards", ask: "Business address and type:\nHours you need covered:" },
} as const satisfies Record<string, { label: string; serviceType: ServiceType; ask: string }>;

export type QuoteKind = keyof typeof QUOTES;

export interface QuotePreset {
  label: string;
  serviceType: ServiceType;
  message: string;
  /** Changes on every request so the form re-applies the same preset twice in a row. */
  nonce: number;
}

interface QuoteState {
  preset: QuotePreset | null;
  requestQuote: (kind: QuoteKind) => void;
}

const QuoteContext = createContext<QuoteState | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState<QuotePreset | null>(null);

  const requestQuote = useCallback((kind: QuoteKind) => {
    const q = QUOTES[kind];
    setPreset({ label: q.label, serviceType: q.serviceType, message: q.ask, nonce: Date.now() });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("quote")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, []);

  return <QuoteContext.Provider value={{ preset, requestQuote }}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside QuoteProvider");
  return ctx;
}

/** Text-link action that scrolls to the quote form with the service picked and the message started. */
export function QuoteLink({ kind, children = "Get a quote", className }: { kind: QuoteKind; children?: ReactNode; className?: string }) {
  const { requestQuote } = useQuote();
  return (
    <button type="button" className={cn(TEXT_LINK, "cursor-pointer", className)} onClick={() => requestQuote(kind)}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
    </button>
  );
}
