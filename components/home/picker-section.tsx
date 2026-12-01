import { QuotePicker } from "@/components/home/quote-picker";
import { Eyebrow, H2, Lede, LiveDot, Mark, MUTED, BODY, Section } from "@/components/home/ui";
import { cn } from "@/lib/utils";

export function PickerSection() {
  return (
    <Section tone="muted" labelledBy="picker-heading">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
        <div>
          <Eyebrow>Two taps to a quote</Eyebrow>
          <h2 id="picker-heading" className={cn("mt-5", H2)}>
            What do you<br />need <Mark>protected?</Mark>
          </h2>
          <Lede className="mt-6">
            Tell us the kind of site and how soon you need cover. We&apos;ll put you on the phone with us, or start your
            quote request for you.
          </Lede>
          <p className={cn(BODY, "mt-8 flex items-center gap-3", MUTED)}>
            <LiveDot /> Free, no-obligation site assessment.
          </p>
        </div>
        <QuotePicker />
      </div>
    </Section>
  );
}
