import { Check, ShieldCheck } from "lucide-react";
import { BODY, CONTENT_GAP, H3, LABEL, Mark, MUTED, NUMERAL, Section, SectionIntro, TextLink } from "@/components/home/ui";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Free site assessment",
    body: "Tell us about your site, event or concern. We walk it with you and identify the risks, entry points and hours that matter.",
  },
  {
    title: "A coverage plan that fits",
    body: "Static guards, mobile patrols, technology, or a hybrid of all three, sized to the threat and your budget.",
  },
  {
    title: "Guards on site, reports in your inbox",
    body: "Trained, licensed officers start on the agreed schedule, with check-in reports so you always know what happened.",
  },
];

const tech = [
  "24/7 video surveillance",
  "CCTV camera towers",
  "Smart card access control",
  "Alarm monitoring & response",
  "Remote monitoring centre",
];

export function HowItWorks() {
  return (
    <Section tone="dark" id="technology" labelledBy="how-heading">
      <SectionIntro
        id="how-heading"
        eyebrow="How it works"
        title={<>Modern threats.<br />Modern <Mark>responses.</Mark></>}
        lede="People and technology working together: guards where you need eyes on, monitored systems everywhere else, and a documented audit trail at all times."
      />
      <div className={cn(CONTENT_GAP, "grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-16")}>
        <ol className="border-b border-white/10">
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-6 border-t border-white/10 py-12 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8">
              <span aria-hidden="true" className={cn(NUMERAL, "[-webkit-text-stroke-color:var(--color-red-on-dark)]")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className={H3}>{s.title}</h3>
                <p className={cn(BODY, "mt-3 max-w-[52ch]", MUTED)}>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="rounded-2xl bg-white/[0.05] p-8 ring-1 ring-white/10 lg:sticky lg:top-32">
          <p className={LABEL}>Technology on every site</p>
          <ul className="mt-6 space-y-4">
            {tech.map((t) => (
              <li key={t} className={cn(BODY, "flex gap-3 text-white/85")}>
                <Check className="mt-1 h-4 w-4 shrink-0 text-red-on-dark" strokeWidth={3} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <TextLink href="#quote" className="mt-8">
            Explore business security
          </TextLink>
        </div>
      </div>

      <p className={cn(BODY, "mt-12 flex items-start gap-3", MUTED)}>
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-red-on-dark" aria-hidden="true" />
        We hire licensed security officers with First Aid Level C and CPR/AED training.
      </p>
    </Section>
  );
}
