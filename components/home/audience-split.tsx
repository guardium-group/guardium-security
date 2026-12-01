import Image from "next/image";
import { Check } from "lucide-react";
import { QuoteLink, type QuoteKind } from "@/components/home/quote-context";
import { BODY, CONTENT_GAP, H3, LABEL, Mark, MUTED, Section, SectionIntro } from "@/components/home/ui";
import { cn } from "@/lib/utils";

const audiences: { kind: QuoteKind; label: string; title: string; points: string[]; image: string; alt: string; cta: string; position?: string }[] = [
  {
    kind: "commercial",
    label: "Businesses & property managers",
    title: "Sites that stay secure after hours",
    points: [
      "Construction sites, condos, offices and retail",
      "Static guards, mobile patrols, or both",
      "Daily check-in reports for your board or owner",
      "Camera towers and access control where guards can't be",
    ],
    image: "/images/home/mobile-patrol.webp",
    alt: "Guardium Security patrol fleet parked in a row",
    cta: "Quote your site",
  },
  {
    kind: "event",
    label: "Events & organizers",
    title: "Events that run without incident",
    points: [
      "Crowd management and access control",
      "Liquor licence compliance",
      "Venue safety for any scale of event",
      "One team from load-in to last guest out",
    ],
    image: "/images/home/event-staff.webp",
    alt: "Event staff member with a radio at an outdoor event",
    position: "object-top",
    cta: "Quote your event",
  },
];

export function AudienceSplit() {
  return (
    <Section tone="light" labelledBy="audience-heading">
      <SectionIntro
        id="audience-heading"
        eyebrow="Who we protect"
        title={<>Property or event,<br />we&apos;ve got the <Mark>night.</Mark></>}
        lede="Trusted by businesses, property managers and event organizers across five provinces."
      />
      <div className={cn(CONTENT_GAP, "grid gap-6 md:grid-cols-2")}>
        {audiences.map((a) => (
          <article key={a.kind} className="group flex flex-col overflow-hidden rounded-2xl bg-paper">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={a.image}
                alt={a.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className={cn("object-cover transition-transform duration-700 motion-safe:group-hover:scale-105", a.position)}
              />
            </div>
            <div className="flex flex-1 flex-col p-8">
              <p className={LABEL}>{a.label}</p>
              <h3 className={cn(H3, "mt-3")}>{a.title}</h3>
              <ul className="mt-6 flex-1 space-y-3">
                {a.points.map((p) => (
                  <li key={p} className={cn(BODY, "flex gap-3", MUTED)}>
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <QuoteLink kind={a.kind} className="mt-8 self-start text-primary">
                {a.cta}
              </QuoteLink>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
