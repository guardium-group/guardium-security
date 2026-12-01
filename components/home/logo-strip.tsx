import Image from "next/image";
import { Container } from "@/components/home/ui";

// tech_logo.png is a duplicate of the Security logo, so it's left out until the real Tech logo exists.
const logos = [
  { src: "/images/partners/security_logo.png", alt: "Guardium Security Services" },
  { src: "/images/partners/gc_logo.png", alt: "Guardium General Contractors" },
  { src: "/images/partners/courier_logo.png", alt: "Guardium Courier Services" },
  { src: "/images/partners/logistics_logo.png", alt: "Guardium Logistics" },
];

export function LogoStrip() {
  return (
    <section aria-labelledby="group-heading" className="overflow-hidden border-b border-gray-200 bg-white py-10">
      <Container>
        <p id="group-heading" className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
          Part of the Guardium Group of Companies
        </p>
      </Container>
      <ul className="sr-only">
        {logos.map((l) => (
          <li key={l.alt}>{l.alt}</li>
        ))}
      </ul>
      <div className="relative mt-6" aria-hidden="true">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
        <div className="flex w-max animate-logo-scroll">
          {[...logos, ...logos, ...logos, ...logos].map((l, i) => (
            <div key={i} className="flex shrink-0 items-center px-8 sm:px-12">
              <Image
                src={l.src}
                alt=""
                width={600}
                height={150}
                className="h-10 w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:h-12"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
