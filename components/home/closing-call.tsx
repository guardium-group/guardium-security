import Image from "next/image";
import { MapPin } from "lucide-react";
import { BODY, Container, Eyebrow, H2, Lede, Mark, PrimaryCta, TextLink } from "@/components/home/ui";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ClosingCall() {
  return (
    <section data-dark="true" aria-labelledby="closing-heading" className="group/s relative overflow-hidden bg-maroon text-white">
      <div className="relative aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
        <Image
          src="/images/home/event-team.webp"
          alt="Guardium Security team standing by a patrol vehicle"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[40%_50%]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-maroon to-transparent lg:bg-gradient-to-r" aria-hidden="true" />
      </div>
      <Container className="relative py-24 lg:py-32">
        <div className="lg:w-1/2 lg:pr-16">
          <Eyebrow>Hire on-site static guards</Eyebrow>
          <h2 id="closing-heading" className={cn("mt-5", H2)}>
            Still thinking?<br />Let&apos;s <Mark>talk.</Mark>
          </h2>
          <Lede className="mt-6">Questions about coverage, cost or timing? Call us and get a free, no-obligation quote today.</Lede>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <PrimaryCta href={site.phone.href}>Call {site.phone.display}</PrimaryCta>
            <TextLink href="#quote">Send the details</TextLink>
          </div>
          <div className="mt-12 border-t border-white/15 pt-8">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
              <MapPin className="h-4 w-4" aria-hidden="true" /> Where we work
            </p>
            <p className={cn(BODY, "mt-3 text-white/80")}>{site.serviceArea.join(" · ")}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
