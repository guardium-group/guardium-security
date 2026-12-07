import { ChevronDown, Phone } from "lucide-react";
import { BODY, H2, LABEL, Section, TextLink } from "@/components/home/ui";
import { faqs } from "@/lib/faqs";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-heading" className="border-t border-gray-100">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <p className={LABEL}>Frequently asked questions</p>
          <h2 id="faq-heading" className={cn(H2, "mt-3")}>Questions about our services</h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-600">Can't find your answer? Call our team any time.</p>
          <a href={site.phone.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">
            <Phone className="size-4" aria-hidden="true" />
            {site.phone.display}
          </a>
        </div>
        <div className="lg:col-span-8">
          <div className="border-b border-gray-200">
            {faqs.map((faq, index) => (
              <details key={faq.q} name="security-faq" open={index === 0} className="group/faq border-t border-gray-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-5 text-base leading-snug font-semibold focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown className="size-5 shrink-0 text-primary motion-safe:transition-transform group-open/faq:rotate-180" aria-hidden="true" />
                </summary>
                <p className={cn(BODY, "max-w-[68ch] pb-6 text-gray-600")}>{faq.a}</p>
              </details>
            ))}
          </div>
          <TextLink href="#quote" className="mt-6 text-sm text-primary">Request a quote</TextLink>
        </div>
      </div>
    </Section>
  );
}
