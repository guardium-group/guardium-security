import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { H2, H3, LABEL, Section, TextLink } from "@/components/home/ui";
import { artwork } from "@/lib/artwork";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const [featured, ...secondary] = [
  {
    category: "Industry insights",
    date: "2024-08-08",
    dateLabel: "August 8, 2024",
    title: "Hybrid Security: Your Personal Guide to Security Services",
    excerpt: "When to combine static guards, mobile patrols, and technology for complete coverage.",
    path: "/hybrid-security-your-personal-guide-to-security-services/",
    image: artwork["blog-hybrid-security"].image,
  },
  {
    category: "Cargo & logistics",
    date: "2024-07-08",
    dateLabel: "July 8, 2024",
    title: "Cargo Theft in Logistics and Transportation: Outsmarting the Sticky Fingers",
    excerpt: "How to reduce cargo theft risks in logistics and transportation.",
    path: "/cargo-theft-in-logistics-and-transportation/",
    image: artwork["blog-cargo-theft"].image,
  },
  {
    category: "Retail security",
    date: "2024-05-09",
    dateLabel: "May 9, 2024",
    title: "Retail Security Matters More Than You Think",
    excerpt: "Loss prevention strategies that protect your business and support a welcoming customer experience.",
    path: "/retail-security-matters-more-than-you-think/",
    image: artwork["blog-retail-security"].image,
  },
];

const CARD = "group bg-paper rounded-2xl ring-1 ring-gray-200 transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export function BlogTeaser() {
  return (
    <Section id="blog" labelledBy="blog-heading" className="border-t border-gray-100">
      <div className="mb-10 flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={LABEL}>Guides &amp; articles</p>
          <h2 id="blog-heading" className={cn(H2, "mt-3")}>Practical security advice</h2>
        </div>
        <TextLink href={site.url + "/blogs/"} className="shrink-0 text-primary">View all articles</TextLink>
      </div>
      <div className="grid gap-4 lg:grid-cols-12">
        <article className="lg:col-span-7">
          <a href={site.url + featured.path} className={cn(CARD, "block overflow-hidden")}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={featured.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
              />
              <span className={cn(LABEL, "absolute top-4 left-4 rounded-full bg-white px-3 py-1.5")}>
                {featured.category}
              </span>
            </div>
            <div className="p-5 sm:p-8">
              <p className="flex items-center gap-2 font-mono text-xs text-gray-600">
                <CalendarDays className="size-3.5" aria-hidden="true" />
                <time dateTime={featured.date}>{featured.dateLabel}</time>
              </p>
              <h3 className={cn(H3, "mt-3 text-balance group-hover:text-primary")}>{featured.title}</h3>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-gray-600">{featured.excerpt}</p>
            </div>
          </a>
        </article>
        <div className="grid content-start gap-4 lg:col-span-5">
          {secondary.map((post) => (
            <article key={post.path}>
              <a href={site.url + post.path} className={cn(CARD, "flex items-start gap-3 p-3 sm:items-center sm:gap-4 sm:p-4")}>
                <div className="relative aspect-[4/3] w-[30%] max-w-36 shrink-0 overflow-hidden rounded-xl">
                  <Image src={post.image} alt="" fill sizes="(min-width: 640px) 144px, 30vw" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-[11px] text-gray-600">
                    <span className="text-primary">{post.category}</span>
                    <time dateTime={post.date}>{post.dateLabel}</time>
                  </p>
                  <h3 className="mt-2 text-sm leading-snug font-semibold group-hover:text-primary">{post.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">{post.excerpt}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
