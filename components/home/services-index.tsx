import Image from "next/image";
import { Camera } from "lucide-react";
import { QuoteLink, type QuoteKind } from "@/components/home/quote-context";
import { BODY, CONTENT_GAP, H3, LiveDot, Mark, MUTED, NUMERAL, Section, SectionIntro } from "@/components/home/ui";
import { cn } from "@/lib/utils";

export const services: { kind: QuoteKind; name: string; cta: string; tagline: string; detail: string; image?: string; alt?: string }[] = [
  {
    kind: "static-guards",
    name: "Static guards",
    cta: "Quote static guards",
    tagline: "Uniformed officers, on site and visible",
    detail: "Professionally trained security officers providing a visible deterrent and immediate on-site response for your facility.",
    image: "/images/home/static-guards.webp",
    alt: "Two Guardium officers in tactical vests beside a patrol vehicle",
  },
  {
    kind: "mobile-patrol",
    name: "Mobile vehicle patrols",
    cta: "Quote mobile patrols",
    tagline: "Construction sites, condos, commercial and retail",
    detail: "Marked patrol vehicles running regular perimeter checks, so your site is seen to all night, not just once.",
    image: "/images/home/mobile-patrol.webp",
    alt: "Row of red Guardium Security patrol vehicles",
  },
  {
    kind: "event-security",
    name: "Event security",
    cta: "Quote event security",
    tagline: "Crowds, access control and liquor licence compliance",
    detail: "End-to-end event security and venue safety for any scale of event, from a charity gala to a festival.",
    image: "/images/home/event-team.webp",
    alt: "Guardium event security team with a patrol vehicle",
  },
  {
    kind: "fire-watch",
    name: "Fire, flood & gas watches",
    cta: "Quote a hazard watch",
    tagline: "When alarms are offline for maintenance or construction",
    detail: "Certified hazard watch personnel providing continuous monitoring until your systems are back online.",
    image: "/images/home/fire-watch.webp",
    alt: "Guardium officers checking a secured exterior door",
  },
  {
    kind: "private-protection",
    name: "Private protection",
    cta: "Quote private protection",
    tagline: "Individuals, executives and high-value transfers",
    detail: "Discreet close protection and private investigation services tailored to the person or asset.",
    image: "/images/home/private-protection.webp",
    alt: "Plain-clothes protection officer speaking into a radio",
  },
  {
    kind: "cctv",
    name: "CCTV & access control",
    cta: "Quote CCTV & access control",
    tagline: "Camera towers, IP cameras and smart card access",
    detail: "Installation and 24/7 monitoring of video surveillance and access control, with a documented audit trail.",
  },
];

/** Stand-in tile for CCTV until there's a real photo of a Guardium camera tower. */
function MonitoringTile() {
  return (
    <div className="flex h-full flex-col justify-between bg-night p-6 text-white">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white/70">
          <LiveDot /> Monitored 24/7
        </span>
        <span className="font-mono text-xs text-white/40">CAM 06</span>
      </div>
      <Camera className="h-14 w-14 text-red-on-dark" strokeWidth={1.5} aria-hidden="true" />
    </div>
  );
}

export function ServicesIndex() {
  return (
    <Section tone="light" id="services" labelledBy="services-heading">
      <SectionIntro
        id="services-heading"
        eyebrow="What we do"
        title={<>Six ways we<br />keep you <Mark>covered.</Mark></>}
        lede="With growing threats to physical security, our experienced team of professionals and consultants keeps you focused on your success."
      />
      <ol className={cn(CONTENT_GAP, "border-b border-gray-200")}>
        {services.map((s, i) => (
          <li
            key={s.kind}
            className="group grid gap-6 border-t border-gray-200 py-10 md:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,17rem)] md:items-start md:gap-8 lg:grid-cols-[8rem_minmax(0,1fr)_minmax(0,26rem)] lg:gap-12"
          >
            <span aria-hidden="true" className={cn(NUMERAL, "[-webkit-text-stroke-color:var(--color-primary)]")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="order-last md:order-none">
              <h3 className={H3}>{s.name}</h3>
              <p className={cn(BODY, "mt-2 font-semibold")}>{s.tagline}</p>
              <p className={cn(BODY, "mt-2 max-w-[52ch]", MUTED)}>{s.detail}</p>
              <QuoteLink kind={s.kind} className="mt-5 text-primary">
                {s.cta}
              </QuoteLink>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              {s.image ? (
                <Image
                  src={s.image}
                  alt={s.alt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 26rem, (min-width: 768px) 17rem, 100vw"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
              ) : (
                <MonitoringTile />
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
