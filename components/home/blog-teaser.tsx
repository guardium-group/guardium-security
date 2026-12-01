import Image from "next/image";
import { BODY, CONTENT_GAP, H3, LABEL, Mark, MUTED, Section, SectionIntro, TextLink } from "@/components/home/ui";
import { cn } from "@/lib/utils";

// Post pages don't exist yet, so every link points back at #blog.
const posts = [
  {
    category: "Industry insights",
    date: "2024-08-08",
    dateLabel: "August 8, 2024",
    title: "Hybrid Security: Your Personal Guide to Security Services",
    excerpt: "Understanding when to combine static guards, mobile patrols, and technology for complete coverage.",
    href: "#blog",
  },
  {
    category: "Cargo & logistics",
    date: "2024-07-08",
    dateLabel: "July 8, 2024",
    title: "Cargo Theft in Logistics and Transportation: Outsmarting the Sticky Fingers",
    excerpt: "How professional mobile patrols and covert surveillance reduce cargo theft incidents at high-risk sites.",
    href: "#blog",
  },
  {
    category: "Retail security",
    date: "2024-05-09",
    dateLabel: "May 9, 2024",
    title: "Retail Security Matters More Than You Think",
    excerpt: "Loss prevention strategies that protect your bottom line without compromising the customer experience.",
    href: "#blog",
  },
];

export function BlogTeaser() {
  const [feature, ...rest] = posts;
  return (
    <Section tone="muted" id="blog" labelledBy="blog-heading">
      <SectionIntro
        id="blog-heading"
        eyebrow="Newsroom"
        title={<>Notes from<br />the <Mark>field.</Mark></>}
        lede="Practical security advice for property managers, site supervisors and business owners."
      />
      <div className={cn(CONTENT_GAP, "grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16")}>
        <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200">
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              src="/images/home/brand-collage.webp"
              alt="Collage of Guardium Security officers, patches and patrol vehicles"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col p-8">
            <p className={LABEL}>
              {feature.category} · <time dateTime={feature.date}>{feature.dateLabel}</time>
            </p>
            <h3 className={cn(H3, "mt-3")}>{feature.title}</h3>
            <p className={cn(BODY, "mt-3", MUTED)}>{feature.excerpt}</p>
            <TextLink href={feature.href} className="mt-6 self-start text-primary">
              Read the guide
            </TextLink>
          </div>
        </article>

        <ul className="border-b border-gray-300">
          {rest.map((p) => (
            <li key={p.title} className="border-t border-gray-300 py-8">
              <p className={LABEL}>
                {p.category} · <time dateTime={p.date}>{p.dateLabel}</time>
              </p>
              <h3 className={cn(H3, "mt-3")}>{p.title}</h3>
              <p className={cn(BODY, "mt-3", MUTED)}>{p.excerpt}</p>
              <TextLink href={p.href} className="mt-5 text-primary">
                Read more
              </TextLink>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
