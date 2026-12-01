"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema, type NewsletterValues } from "@/lib/schemas";
import { Container, LABEL } from "@/components/home/ui";
import { socialIcons } from "@/components/home/social-icons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const company = [
  { label: "Home", href: "#top" },
  { label: "About us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#technology" },
  { label: "FAQ", href: "#faq" },
  { label: "Blog", href: "#blog" },
];

const services = [
  { label: "Static guards", href: "#services" },
  { label: "Mobile patrols", href: "#services" },
  { label: "Event security", href: "#services" },
  { label: "CCTV & access control", href: "#technology" },
  { label: "Google reviews", href: site.googleReviewsUrl },
  { label: "Get a quote", href: "#quote" },
];

const LINK = "inline-flex min-h-11 items-center text-white/70 transition-colors hover:text-white";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const form = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema), defaultValues: { email: "" } });

  function onSubscribe(values: NewsletterValues) {
    // TODO: no backend yet. Wire to the mailing list before launch.
    console.log("Newsletter signup:", values);
    setSubscribed(true);
  }

  return (
    <footer data-dark="true" className="group/s bg-night text-white">
      <Container className="grid gap-12 pt-20 pb-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_repeat(2,minmax(0,0.7fr))_minmax(0,1.2fr)] lg:gap-10">
        <div>
          <div className="inline-flex rounded-xl bg-white px-4 py-3">
            <Image src="/images/partners/security_logo.png" alt={site.name} width={600} height={150} className="h-10 w-auto" />
          </div>
          <p className="mt-6 max-w-[38ch] leading-relaxed text-white/70">
            From static security guards to mobile patrols, we do it all, with more than 25 years of combined experience
            protecting communities across five provinces.
          </p>
          <ul className="mt-6 flex items-center gap-2" aria-label="Guardium Security on social media">
            {site.social.map((s) => {
              const Icon = socialIcons[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-white/70 ring-1 ring-white/15 transition-colors hover:bg-white hover:text-night focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-on-dark"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.16em] text-white/50">Part of</span>
            <div className="rounded-lg bg-white px-3 py-2">
              <Image src="/images/ggc_logo.png" alt="Guardium Group of Companies" width={600} height={150} className="h-6 w-auto" />
            </div>
          </div>
        </div>

        <nav aria-labelledby="footer-company">
          <p id="footer-company" className={LABEL}>Company</p>
          <ul className="mt-4">
            {company.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={LINK}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-services">
          <p id="footer-services" className={LABEL}>Services</p>
          <ul className="mt-4">
            {services.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={LINK}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={LABEL}>Stay updated</p>
          {subscribed ? (
            <p className="mt-4 text-green-400" role="status">You&apos;re subscribed. Thank you!</p>
          ) : (
            <form onSubmit={form.handleSubmit(onSubscribe)} className="mt-4 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row" noValidate>
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                aria-invalid={!!form.formState.errors.email}
                aria-describedby={form.formState.errors.email ? "footer-email-error" : undefined}
                className="min-h-12 min-w-0 flex-1 rounded-full bg-white/[0.06] px-5 text-white ring-1 ring-white/15 placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-on-dark"
                {...form.register("email")}
              />
              <button
                type="submit"
                className="min-h-12 rounded-full bg-primary px-6 font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
              >
                Subscribe
              </button>
            </form>
          )}
          {form.formState.errors.email && (
            <p id="footer-email-error" className="mt-2 text-sm text-red-on-dark" role="alert">
              {form.formState.errors.email.message}
            </p>
          )}
          <address className="mt-8 space-y-1 not-italic text-white/70">
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <a href={site.phone.href} className={cn(LINK, "font-semibold text-white")}>{site.phone.full}</a>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 pb-28 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between md:pb-6">
          <p>© {new Date().getFullYear()} {site.legalName} All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-6">
            {/* Placeholder until the policy pages exist */}
            <a href="#" className="inline-flex min-h-11 items-center hover:text-white">Privacy policy</a>
            <a href="#" className="inline-flex min-h-11 items-center hover:text-white">Terms of service</a>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
