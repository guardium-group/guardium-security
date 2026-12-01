import { Mail, MapPin, Phone } from "lucide-react";
import { QuoteForm } from "@/components/home/quote-form";
import { BODY, Eyebrow, H2, Lede, LiveDot, Mark, MUTED, PrimaryCta, Section } from "@/components/home/ui";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const DETAIL = "flex items-start gap-4";
const ICON = "mt-1 h-5 w-5 shrink-0 text-primary";

export function QuoteSection() {
  return (
    <Section tone="light" id="quote" labelledBy="quote-heading">
      {/* Old in-page links used #contact */}
      <span id="contact" className="absolute top-0" aria-hidden="true" />
      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>Get in touch</Eyebrow>
          <h2 id="quote-heading" className={cn("mt-5", H2)}>
            Get a free<br /><Mark>quote.</Mark>
          </h2>
          <Lede className="mt-6">
            We serve Edmonton, Calgary and communities across five provinces, from BC to Ontario. Send the details for a no-obligation
            consultation, or call us any time.
          </Lede>
          <div className="mt-10">
            <PrimaryCta href={site.phone.href}>Call {site.phone.display}</PrimaryCta>
          </div>

          <address className="mt-12 space-y-6 border-t border-gray-200 pt-8 not-italic">
            <a href={site.phone.href} className={cn(DETAIL, "group")}>
              <Phone className={ICON} aria-hidden="true" />
              <span>
                <span className="block text-sm text-gray-600">Phone, 24/7</span>
                <span className="block font-semibold group-hover:text-primary">{site.phone.full}</span>
              </span>
            </a>
            <a href={`mailto:${site.email}`} className={cn(DETAIL, "group")}>
              <Mail className={ICON} aria-hidden="true" />
              <span>
                <span className="block text-sm text-gray-600">Email</span>
                <span className="block font-semibold group-hover:text-primary">{site.email}</span>
              </span>
            </a>
            <div className={DETAIL}>
              <MapPin className={ICON} aria-hidden="true" />
              <span>
                <span className="block text-sm text-gray-600">Head office</span>
                <span className="block font-semibold">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </span>
            </div>
          </address>
          <p className={cn(BODY, "mt-8 flex items-center gap-3", MUTED)}>
            <LiveDot /> Answering now, 24/7.
          </p>
        </div>
        <QuoteForm />
      </div>
    </Section>
  );
}
