"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Menu, Phone } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Container, LiveDot, PrimaryCta } from "@/components/home/ui";
import { site } from "@/lib/site";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "How it works", href: "#technology" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#quote" },
];

export function NavBar() {
  const [open, setOpen] = useState(false);
  // Section picked in the mobile menu. We scroll to it after the sheet has closed, because
  // Radix hands focus back to the menu button on close, which would undo a native hash jump.
  const pending = useRef<string | null>(null);

  function scrollToPending(e: Event) {
    e.preventDefault();
    const href = pending.current;
    pending.current = null;
    if (!href) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(href)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", href);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-4">
        <a href="#top" className="shrink-0" aria-label={`${site.name}, back to top`}>
          <Image
            src="/images/partners/security_logo.png"
            alt={site.name}
            width={600}
            height={150}
            preload
            className="h-10 w-auto sm:h-12"
          />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-gray-700 transition-colors hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <span className="hidden items-center gap-2 text-sm font-medium text-gray-700 xl:flex">
            <LiveDot /> Dispatch 24/7
          </span>
          <PrimaryCta href={site.phone.href} size="sm" compactOnXs className="hidden shadow-none sm:inline-flex">
            {site.phone.display}
          </PrimaryCta>
          <a
            href={site.phone.href}
            aria-label={`Call ${site.phone.display}`}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white sm:hidden"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-gray-200 text-night transition-colors hover:bg-paper lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white" onCloseAutoFocus={scrollToPending}>
              <SheetHeader>
                <SheetTitle>
                  <Image src="/images/partners/security_logo.png" alt={site.name} width={600} height={150} className="h-10 w-auto" />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="mt-6 flex flex-col px-4">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      pending.current = l.href;
                      setOpen(false);
                    }}
                    className="flex min-h-12 items-center border-b border-gray-100 font-display text-xl font-bold tracking-[-0.02em] text-night hover:text-primary"
                  >
                    {l.label}
                  </a>
                ))}
                <div className="mt-8">
                  <PrimaryCta href={site.phone.href}>Call {site.phone.display}</PrimaryCta>
                </div>
                <p className="mt-6 flex items-center gap-2 text-sm text-gray-600">
                  <LiveDot /> Dispatch is answering 24/7
                </p>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
