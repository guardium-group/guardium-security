const directory = "/images/artwork-v1";

export const heroArtwork = {
  desktop: `${directory}/hero.webp`,
  mobile: `${directory}/hero-mobile.webp`,
};

export const socialArtwork = {
  url: `${directory}/social.jpg`,
  width: 1200,
  height: 630,
  alt: "Cinematic artwork of two security officers walking beside a red SUV outside a commercial property at dusk",
};

export const artwork = {
  "static-guards": {
    image: `${directory}/static-guards.webp`,
    alt: "A uniformed security officer greeting a visitor at an office entrance",
  },
  "mobile-patrols": {
    image: `${directory}/mobile-patrols.webp`,
    alt: "A security officer on an evening patrol beside a red SUV",
  },
  "event-security": {
    image: `${directory}/event-security.webp`,
    alt: "Event security staff coordinating access at an outdoor venue",
  },
  "fire-flood-gas-watches": {
    image: `${directory}/fire-flood-gas-watches.webp`,
    alt: "A security officer recording a watch round in a service corridor",
  },
  "private-investigation-protection": {
    image: `${directory}/private-investigation-protection.webp`,
    alt: "A plain-clothes protection professional accompanying a client outside a building",
  },
  "cctv-access-control": {
    image: `${directory}/cctv-access-control.webp`,
    alt: "A technician working on a door card reader beneath a security camera",
  },
  "healthcare": {
    image: `${directory}/healthcare.webp`,
    alt: "A security officer giving a visitor directions at a healthcare reception",
  },
  "commercial-yards": {
    image: `${directory}/commercial-yards.webp`,
    alt: "A security officer making a round at a fenced equipment yard",
  },
  "retail-shopping-centres": {
    image: `${directory}/retail-shopping-centres.webp`,
    alt: "A security officer walking through a shopping centre concourse",
  },
  "logistics-warehousing": {
    image: `${directory}/logistics-warehousing.webp`,
    alt: "A security officer and site coordinator talking near a warehouse loading dock",
  },
  "property-management-residential": {
    image: `${directory}/property-management-residential.webp`,
    alt: "A concierge greeting a resident in a condominium lobby",
  },
  "industrial-commercial-facilities": {
    image: `${directory}/industrial-commercial-facilities.webp`,
    alt: "A security officer and site worker outside an industrial facility",
  },
  "construction": {
    image: `${directory}/construction.webp`,
    alt: "A security officer walking the fenced perimeter of a construction site",
  },
  "blog-hybrid-security": {
    image: `${directory}/blog-hybrid-security.webp`,
    alt: "A security officer and a security camera at a commercial entrance",
  },
  "blog-cargo-theft": {
    image: `${directory}/blog-cargo-theft.webp`,
    alt: "A security officer walking a distribution yard beside parked cargo trailers",
  },
  "blog-retail-security": {
    image: `${directory}/blog-retail-security.webp`,
    alt: "A security officer near a shop entrance while an associate arranges merchandise",
  },
} as const;
