import Image from "next/image";
import { QuoteLink } from "@/components/home/quote-context";
import { BODY, CONTENT_GAP, H3, Mark, MUTED, NUMERAL, Section, SectionIntro, TextLink } from "@/components/home/ui";
import { services } from "@/lib/catalog";
import { cn } from "@/lib/utils";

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
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-5 text-primary">
                <TextLink href={`/services/${s.slug}`}>Learn more <span className="sr-only">about {s.name}</span></TextLink>
                <QuoteLink kind={s.kind}>{s.cta}</QuoteLink>
              </div>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(min-width: 1024px) 26rem, (min-width: 768px) 17rem, 100vw"
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
