import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/lib/site";
import { serializeJsonLd } from "@/lib/structured-data";

type Breadcrumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: readonly Breadcrumb[] }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ label, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: href ? new URL(href, site.url).href : undefined,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map(({ label, href }) => (
          <li key={label} className="flex items-center gap-2">
            {label !== "Home" && <ChevronRight className="size-3 shrink-0" aria-hidden="true" />}
            {href ? <Link href={href} className="hover:text-primary hover:underline">{label}</Link> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
