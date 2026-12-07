"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { Container, LiveDot, PrimaryCta } from "@/components/home/ui";
import { socialIcons } from "@/components/home/social-icons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/#about" },
  { label: "Blog", href: "/#blog" },
  { label: "Careers", href: "/careers" },
];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismissOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismissOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header ref={header} className="pointer-events-none sticky top-0 z-[60]">
      <div className="pointer-events-auto bg-gradient-to-r from-maroon to-primary-hover text-white">
        <Container className="flex min-h-9 items-center justify-between gap-2 px-3 sm:px-6">
          <a href={site.phone.href} className="flex min-h-9 items-center gap-2 font-mono text-xs hover:underline">
            <LiveDot /> 24/7 dispatch
          </a>
          <div className="flex items-center">
            {site.social.map(({ label, href }) => {
              const Icon = socialIcons[label];
              return (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="grid size-9 place-items-center rounded-full hover:bg-white/15">
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </Container>
      </div>

      <Container className="relative px-3 py-2 sm:px-6">
        <div className={cn(
          "pointer-events-auto flex min-h-15 items-center justify-between gap-2 rounded-full border bg-white/95 px-3 backdrop-blur-xl transition-shadow sm:px-5",
          scrolled ? "border-gray-200 shadow-lg" : "border-gray-100 shadow-sm",
        )}>
          <Link href="/" className="shrink-0" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
            <Image src="/images/partners/security_logo.png" alt={site.name} width={600} height={150}
              preload className="h-8 w-auto sm:h-9" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-7">
            {links.map(({ label, href }) => (
              <Link key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-semibold text-night hover:text-primary">
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <a href={site.phone.href} aria-label={`Call ${site.phone.display}`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full text-sm font-bold text-primary hover:bg-paper">
              <Phone className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">{site.phone.display}</span>
            </a>
            <PrimaryCta href="/#quote" size="sm" icon="arrow" className="hidden shadow-none lg:inline-flex">
              Get a quote
            </PrimaryCta>
            <button ref={toggle} type="button" aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}
              className="grid size-11 place-items-center rounded-full text-night hover:bg-paper lg:hidden">
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
        <nav id="mobile-menu" aria-label="Mobile" hidden={!open}
          className="pointer-events-auto absolute inset-x-3 top-full max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-3xl border border-gray-200 bg-white p-4 shadow-xl sm:inset-x-6 lg:hidden">
          {links.map(({ label, href }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className="flex min-h-11 items-center border-b border-gray-100 px-2 font-semibold text-night hover:text-primary">
              {label}
            </Link>
          ))}
          <div className="px-2 pt-4">
            <PrimaryCta href="/#quote" size="sm" icon="arrow" onClick={() => setOpen(false)}>
              Get a quote
            </PrimaryCta>
          </div>
        </nav>
      </Container>
    </header>
  );
}
