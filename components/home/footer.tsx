import Image from "next/image";
import { Container } from "@/components/home/ui";
import { socialIcons } from "@/components/home/social-icons";
import { services } from "@/lib/catalog";
import { site } from "@/lib/site";

const companyLinks = [
  { label: "About us", href: "/#about" },
  { label: "Industries", href: "/industries" },
  { label: "Careers", href: "/careers" },
  { label: "FAQ", href: "/#faq" },
  { label: "Blog", href: "/#blog" },
  { label: "Google reviews", href: site.googleReviewsUrl },
  { label: "Privacy policy", href: site.url + "/privacy-policy/" },
];

const LINK = "inline-flex min-h-9 items-center text-white/75 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const LABEL = "mb-3 font-mono text-xs uppercase tracking-[0.16em] text-white/65";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -top-42 left-0 size-80 rounded-full bg-primary/20 blur-[100px]" />
      <Container className="relative">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 pt-14 pb-10 sm:gap-x-8 lg:grid-cols-4 lg:pt-16">
          <div className="col-span-2 lg:col-span-1">
            <a href="/" className="inline-flex rounded-lg bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Image src="/images/partners/security_logo.png" alt={site.name} width={600} height={150} className="h-8 w-auto" />
            </a>
            <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-white/75">
              Security guards, mobile patrols, and protective services based in Edmonton.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Guardium Security on social media">
              {site.social.map(({ label, href }) => {
                const Icon = socialIcons[label];
                return (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" aria-label={label + " (opens in a new tab)"} className="flex size-10 items-center justify-center rounded-lg bg-white/10 text-white/80 transition-colors hover:bg-white hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                      <Icon className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-labelledby="footer-services" className="text-sm">
            <p id="footer-services" className={LABEL}>Services</p>
            <ul>
              <li><a href="/services" className={LINK}>All services</a></li>
              {services.map(({ slug, name }) => (
                <li key={slug}><a href={`/services/${slug}`} className={LINK}>{name}</a></li>
              ))}
              <li><a href="/#technology" className={LINK}>How it works</a></li>
              <li><a href="/#quote" className={LINK}>Get a quote</a></li>
            </ul>
          </nav>

          <div className="text-sm">
            <p className={LABEL}>Service areas</p>
            <ul className="grid gap-x-3 gap-y-3 leading-snug text-white/75 sm:grid-cols-2">
              {site.serviceArea.map((area) => <li key={area}>{area}</li>)}
            </ul>
          </div>

          <div className="col-span-2 grid grid-cols-2 gap-x-4 gap-y-6 text-sm lg:col-span-1 lg:block">
            <nav aria-labelledby="footer-company">
              <p id="footer-company" className={LABEL}>Company</p>
              <ul>
                {companyLinks.map(({ label, href }) => <li key={href}><a href={href} className={LINK}>{label}</a></li>)}
              </ul>
            </nav>
            <div className="min-w-0 lg:mt-6">
              <p className={LABEL}>Contact</p>
              <address className="leading-relaxed text-white/75 not-italic">
                <p>{site.address.line1}</p>
                <p>{site.address.line2}</p>
                <a href={site.phone.href} className={LINK}>{site.phone.display}</a>
                <a href={"mailto:" + site.email} className={LINK + " wrap-anywhere"}>{site.email}</a>
              </address>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-5 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] text-xs text-white/65 md:flex-row md:items-center md:justify-between md:pb-5">
          <p>© {new Date().getFullYear()} {site.legalName} All rights reserved.</p>
          <p>A <a href="https://guardiumgroup.com/" className="text-white/80 hover:text-white hover:underline">Guardium Group</a> company</p>
        </div>
      </Container>
    </footer>
  );
}
