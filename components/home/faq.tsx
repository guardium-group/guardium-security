import { Plus } from "lucide-react";
import { BODY, CONTENT_GAP, H3, Mark, MUTED, Section, SectionIntro } from "@/components/home/ui";
import { faqs } from "@/lib/faqs";
import { cn } from "@/lib/utils";

/**
 * Native <details> accordion: no client JS, and every answer is in the server HTML,
 * so search and AI crawlers read all of them even while they're collapsed.
 */
export function Faq() {
  return (
    <Section tone="dark" id="faq" labelledBy="faq-heading">
      <SectionIntro
        id="faq-heading"
        eyebrow="FAQ"
        title={<>Questions,<br /><Mark>answered.</Mark></>}
        lede="Straight answers to what clients ask us most. Anything else, call us any time."
      />
      <div className={cn(CONTENT_GAP, "border-b border-white/10")}>
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="group/faq border-t border-white/10">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-8 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 [&::-webkit-details-marker]:hidden">
              <h3 className={cn(H3, "max-w-[40ch]")}>{f.q}</h3>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-white/20 transition-transform group-open/faq:rotate-45" aria-hidden="true">
                <Plus className="h-5 w-5" />
              </span>
            </summary>
            <p className={cn(BODY, "-mt-2 max-w-[68ch] pb-8", MUTED)}>{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
