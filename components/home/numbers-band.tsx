import { BODY, CONTENT_GAP, H3, Mark, MUTED, STAT, Section, SectionIntro } from "@/components/home/ui";
import { cn } from "@/lib/utils";

const stats = [
  { value: "25+", title: "Years of combined experience", body: "Combined experience across static guards, mobile patrols and integrated security technology." },
  { value: "24/7", title: "Always on", body: "Guards, patrols and monitoring around the clock, every day of the year.", dial: true },
  { value: "5", title: "Provinces served", body: "Alberta, British Columbia, Saskatchewan, Manitoba and Ontario." },
  { value: "1000+", title: "Events secured", body: "From charity galas with liquor licence compliance to large-scale public events." },
];

const values = ["Community centric", "Investing in our people", "Commitment to our clients", "Opportunity diversification"];

/** Slow sweeping dial on the 24/7 card, like a patrol route coming round again. */
function PatrolDial() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" />
      <g className="origin-center motion-safe:animate-[spin_14s_linear_infinite]">
        <path d="M32 4 A28 28 0 0 1 56.2 18" fill="none" stroke="var(--color-red-on-dark)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="56.2" cy="18" r="3.5" fill="var(--color-red-on-dark)" />
      </g>
    </svg>
  );
}

export function NumbersBand() {
  return (
    <Section tone="dark" id="about" labelledBy="about-heading">
      <SectionIntro
        id="about-heading"
        eyebrow="Who we are"
        title={<>Dynamic and<br />always <Mark>on.</Mark></>}
        lede="Guardium Security Services Ltd provides comprehensive security that propels businesses forward, from construction sites and office towers to condos, retail and large-scale events."
      />
      <div className={cn(CONTENT_GAP, "grid gap-6 md:grid-cols-2")}>
        {stats.map((s) => (
          <div key={s.title} className="flex flex-col rounded-2xl bg-white/[0.05] p-8 ring-1 ring-white/10">
            <div className="flex items-start justify-between gap-4">
              <span className={cn(STAT, "text-red-on-dark")}>{s.value}</span>
              {s.dial && <PatrolDial />}
            </div>
            <h3 className={cn(H3, "mt-10")}>{s.title}</h3>
            <p className={cn(BODY, "mt-3", MUTED)}>{s.body}</p>
          </div>
        ))}
      </div>
      <p className={cn(BODY, "mt-10 border-t border-white/10 pt-8 text-white/70")}>
        <span className="mr-3 text-xs font-semibold uppercase tracking-[0.16em] text-eyebrow-on-dark">Our values</span>
        {values.join(" · ")}
      </p>
    </Section>
  );
}
