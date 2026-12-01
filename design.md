<design-context>
---
version: 1.0
name: Guardium Security
description: "Editorial, photo-led marketing system for Guardium Security Services. Real Guardium photography, heavy Archivo display headlines with a red underline Mark on the key word, outlined numerals, and four section tones (white, warm paper, near-black, deep maroon). Creative direction taken from the Cliff's Towing /edmonton-towing landing page; palette from the Guardium hiring-ad brand. Calm, confident and conversion-focused: one filled red pill button, one text link, a phone number always within reach."

colors:
  primary: "#d1000b"
  primary-hover: "#a8000a"
  on-primary: "#ffffff"
  red-on-dark: "#ff4d55"
  eyebrow-on-dark: "#ff6b70"
  night: "#0a0c10"
  maroon: "#3a0006"
  paper: "#f4f2ee"
  white: "#ffffff"
  ink: "#0a0c10"
  ink-muted: "#4b5563"
  hairline: "#e5e7eb"
  live: "#22c55e"

typography:
  display:
    fontFamily: "Archivo"
    weights: [600, 700, 800]
    h1: "clamp(2rem, 12.2vw - 6px, 3.5rem) → sm: clamp(3.5rem, 7vw, 5.75rem); leading 0.95; tracking -0.045em; 800"
    h2: "clamp(1.75rem, 11vw - 5.5px, 2.25rem) → sm: clamp(2.25rem, 4.4vw, 3.5rem); leading 1.02; tracking -0.04em; 800"
    h3: "1.5rem; leading tight; tracking -0.02em; 700"
    stat: "clamp(4rem, 8vw, 6.5rem); leading 0.9; tracking -0.05em; 800"
    numeral: "same as stat, transparent fill, 1.5px red stroke"
    quote: "clamp(1.375rem, 2.4vw, 2rem); leading snug; 600"
  body:
    fontFamily: "Mulish"
    lede: "1.125rem / relaxed, max 46ch"
    body: "1rem / relaxed"
    label: "0.75rem, 600, uppercase, tracking 0.16em, red"
  mono:
    fontFamily: "IBM Plex Mono"
    use: "counters (01 / 03) and small status tags only"

spacing:
  container: "max-w-7xl, px-6 / lg:px-8"
  section: "py-24 / lg:py-32"
  intro-to-content: "mt-14 / lg:mt-20"
  card-padding: "p-8"
  grid-gap: "gap-6"
  hairline-row: "py-10 or py-12"

radius:
  card: 16px
  tile: 12px
  input: 8px
  button: 9999px

shadows:
  float-card: "0 24px 60px -28px rgba(10,12,16,0.35) + 1px ring #e5e7eb"
  cta: "shadow-lg in primary at 25%"

motion:
  hero-kenburns: "26s ease-in-out alternate, scale 1.04 → 1.14"
  headline-rise: "0.7s cubic-bezier(0.2,0.7,0.2,1), second line +120ms"
  photo-hover: "scale 1.05 over 700ms"
  dial: "14s linear spin"
  reduced-motion: "all of the above off; smooth scroll off"
---

## Rationale

**Real photos, never stock.** Guardium's credibility is its people and its red patrol fleet. Every photo is a real Guardium photo cropped from the originals in `public/images/` by `scripts/prepare-home-images.mjs`. Where there's no photo yet (CCTV), use a dark typographic tile, not stock.

**One headline pattern.** Every heading is two short authored lines split with `<br />`, and the last key word gets the red `<Mark>` underline. On phones h1/h2 scale with the viewport so each authored line stays on one line down to 320px. If a line wraps on a phone, shorten the words; don't shrink the type.

**Two buttons, no more.** `PrimaryCta` is the only filled button: a red pill with a white round icon badge. `TextLink` is the only secondary action: bold text plus an arrow. A third style dilutes the call to action.

**Tones create rhythm.** Sections alternate light (white), muted (paper #f4f2ee), dark (night #0a0c10) and maroon (#3a0006, closing band only). Components adapt automatically through `data-dark` and the `group/s` variant (`group-data-[dark=true]/s:`).

**The phone is always within reach.** The nav, the hero glass bar, the picker call card, the quote section, the closing band and the mobile sticky call bar all offer 780-809-7860 (`lib/site.ts`).

## Components (components/home/)

- `ui.tsx`: Section, Container, SectionIntro, Eyebrow, Mark, Lede, PrimaryCta, TextLink, LiveDot and the type constants (H1, H2, H3, STAT, NUMERAL, QUOTE, BODY, LABEL, MUTED, CONTENT_GAP, TEXT_LINK, FLOAT_CARD). Don't add one-off sizes in sections.
- `quote-context.tsx`: QuoteProvider, `requestQuote(kind)` and `QuoteLink`. These pre-fill the quote form (service and a message template) and scroll to `#quote`. The visitor's own typing is never overwritten.
- Homepage order: NavBar → Hero → LogoStrip → ServicesIndex → NumbersBand (#about) → PickerSection → AudienceSplit → HowItWorks (#technology) → Reviews → BlogTeaser (#blog) → QuoteSection (#quote / #contact) → ClosingCall → Footer, plus StickyCallBar below md.

## Photo treatment
- `object-cover` inside fixed aspect boxes: 16/9 for service rows, 4/3 for picker tiles, 3/2 for audience cards. Only the hero is full-bleed, and the closing photo fills half the band.
- Corners are `rounded-2xl`. No filters or duotones.
- Dark gradients only where text sits on a photo: the hero, and the closing photo fading into maroon.
- Hover zoom of 1.05 is driven by the parent `group`.
- Use `preload` (not the deprecated `priority`) for the hero image and the logo (Next 16).

## Accessibility
- Every interactive element has a tap target of at least 44px (`min-h-11` / `min-h-12`). TextLink extends its hit area with an `after:` pseudo-element.
- Contrast:
  - `#d1000b` on white ≈ 5.6:1, which passes AA.
  - On `#0a0c10`, use `#ff4d55` / `#ff6b70` for red text (≈ 5.5:1 or better), never `#d1000b`.
  - White at 70% on night is used for muted body text.
- Visible focus uses a 4px red ring at 40% on buttons, and an underline on text links.
- `prefers-reduced-motion` turns off Ken Burns, rise, dial spin, logo scroll and smooth scrolling.
- The review carousel is `aria-live="polite"` with a fixed min-height. The picker steps are `aria-live` too.
</design-context>

Use the design system above, and the primitives in `components/home/ui.tsx`, for all UI you generate in this project.
