import Image from "next/image";
import { Container, Eyebrow, H1, LiveDot, Mark, PrimaryCta, TextLink } from "@/components/home/ui";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="top"
      data-dark="true"
      aria-labelledby="hero-heading"
      className="group/s relative flex min-h-[640px] flex-col overflow-hidden bg-night text-white lg:min-h-[760px]"
    >
      <div className="absolute inset-0 home-kenburns">
        <Image
          src="/images/home/hero-team.webp"
          alt="Guardium Security officers standing in front of a marked patrol vehicle"
          fill
          sizes="100vw"
          preload
          className="object-cover object-[65%_35%]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/25" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/70 to-transparent" aria-hidden="true" />

      <Container className="relative flex flex-1 flex-col justify-center py-24 lg:py-32">
        <Eyebrow>Protecting what matters most</Eyebrow>
        <h1 id="hero-heading" className={cn("mt-6 max-w-4xl", H1)}>
          <span className="home-rise block">Edmonton security guards</span>
          <span className="home-rise block [animation-delay:120ms]">&amp; mobile <Mark>patrols.</Mark></span>
        </h1>
        <p className="mt-8 max-w-[46ch] text-lg leading-relaxed text-white/80">
          Static guards, mobile patrols, event security and CCTV across five provinces, 24/7.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <PrimaryCta href="#quote" icon="arrow">Get a free quote</PrimaryCta>
          <TextLink href={site.phone.href}>Call 24/7</TextLink>
        </div>
      </Container>

      <Container className="relative pb-8 lg:pb-10">
        <div className="flex flex-col gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-3">
            <LiveDot />
            <p className="text-sm text-white/80">
              <span className="font-semibold text-white">Guards on duty now.</span> Across five provinces, 24/7.
            </p>
          </div>
          <a
            href={site.phone.href}
            className="inline-flex min-h-11 items-center font-display text-2xl font-extrabold tracking-[-0.02em] transition-colors hover:text-[#ff8a8e]"
          >
            {site.phone.display}
          </a>
        </div>
      </Container>
    </section>
  );
}
