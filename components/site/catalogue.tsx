import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { Container, H1, H2, H3, LABEL, PrimaryCta } from "@/components/home/ui";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { quoteEmailHref } from "@/lib/contact";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type CatalogueSection = "services" | "industries";

type Listing = {
  slug: string;
  name: string;
  title?: string;
  tagline: string;
  detail: string;
  image: string;
  alt: string;
};

type Detail = Listing & {
  overview: string;
  coverage: readonly string[];
  quoteDetails: string;
};

const sections = {
  services: { label: "Services", title: "Security services" },
  industries: { label: "Industries", title: "Industries we serve" },
} as const;

function CatalogueImage({ item, detail = false }: { item: Listing; detail?: boolean }) {
  return (
    <div className={cn("relative aspect-[16/9] overflow-hidden bg-night", detail && "rounded-2xl")}>
      <Image
        src={item.image}
        alt={item.alt}
        fill
        loading={detail ? "eager" : "lazy"}
        sizes={detail ? "(min-width: 1024px) 48vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        className={cn("object-cover", !detail && "transition-transform duration-500 motion-safe:group-hover:scale-105")}
      />
    </div>
  );
}

export function CatalogueIndex({ section, description, entries }: {
  section: CatalogueSection;
  description: string;
  entries: readonly Listing[];
}) {
  const { label, title } = sections[section];

  return (
    <main className="bg-paper py-10 sm:py-16">
      <Container>
        <Breadcrumbs items={[{ label }]} />
        <h1 className={cn(H1, "mt-8")}>{title}</h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-gray-600">{description}</p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <li key={entry.slug}>
              <Link
                href={`/${section}/${entry.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <CatalogueImage item={entry} />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h2 className={cn(H3, "text-xl group-hover:text-primary")}>{entry.title ?? entry.name}</h2>
                  <p className="flex-1 text-sm leading-relaxed text-gray-600">{entry.detail}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Learn more <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}

export function CatalogueDetail({ section, entry, related }: {
  section: CatalogueSection;
  entry: Detail;
  related: readonly Listing[];
}) {
  const title = entry.title ?? entry.name;
  const label = sections[section].label;
  const relatedSection = section === "services" ? "industries" : "services";

  return (
    <main>
      <div className="border-b border-gray-200 bg-paper py-10 sm:py-16">
        <Container>
          <Breadcrumbs items={[{ label, href: `/${section}` }, { label: title }]} />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className={LABEL}>{entry.tagline}</p>
              <h1 className={cn(H1, "mt-3")}>{title}</h1>
              <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-gray-600">{entry.detail}</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <PrimaryCta href={quoteEmailHref(title)} icon="arrow" size="sm">Email for a quote</PrimaryCta>
                <a className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline" href={site.phone.href}>
                  <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
                </a>
              </div>
            </div>
            <CatalogueImage item={entry} detail />
          </div>
        </Container>
      </div>

      <Container className="grid gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
        <section aria-labelledby="coverage-heading">
          <h2 id="coverage-heading" className={H2}>{section === "services" ? "What the service covers" : "What to plan for"}</h2>
          <p className="mt-5 max-w-prose leading-relaxed text-gray-600">{entry.overview}</p>
          <ul className="mt-6 grid gap-4">
            {entry.coverage.map((item) => (
              <li className="flex items-start gap-3 leading-relaxed text-gray-700" key={item}>
                <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" /> {item}
              </li>
            ))}
          </ul>
        </section>
        <aside className="rounded-2xl bg-paper p-6 sm:p-8" aria-labelledby="quote-details-heading">
          <h2 id="quote-details-heading" className={H3}>What to include in your quote request</h2>
          <p className="mt-4 leading-relaxed text-gray-600">{entry.quoteDetails}</p>
          <a className="mt-5 inline-flex max-w-full min-h-11 items-center font-semibold break-all text-primary hover:underline" href={quoteEmailHref(title)}>
            {site.email}
          </a>
        </aside>
      </Container>

      <section className="border-t border-gray-200 bg-paper py-12 sm:py-16" aria-labelledby="related-heading">
        <Container>
          <h2 id="related-heading" className={H2}>{section === "services" ? "Related industries" : "Related services"}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  className="flex h-full min-h-12 items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 font-semibold hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  href={`/${relatedSection}/${item.slug}`}
                >
                  {item.title ?? item.name} <ArrowUpRight className="size-4 shrink-0 text-primary" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
