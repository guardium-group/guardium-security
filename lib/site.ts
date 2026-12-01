/** Business details used across the homepage. One place to change the phone number or address. */
export const site = {
  name: "Guardium Security Services",
  legalName: "Guardium Security Services Ltd.",
  url: "https://guardiumsecurity.com",
  phone: {
    display: "780-809-7860",
    full: "+1 780-809-7860",
    href: "tel:+17808097860",
  },
  email: "info@guardiumsecurity.com",
  address: {
    line1: "#206 – 4918 Roper Road",
    line2: "Edmonton, AB T6B 3T7",
    // Same address split into fields for structured data.
    street: "#206 – 4918 Roper Road",
    locality: "Edmonton",
    region: "AB",
    postalCode: "T6B 3T7",
    country: "CA",
  },
  // Five provinces, plus the major cities named on the current guardiumsecurity.com.
  serviceArea: [
    "Alberta",
    "British Columbia",
    "Saskatchewan",
    "Manitoba",
    "Ontario",
    "Edmonton",
    "Calgary",
    "Vancouver",
    "Kelowna",
    "Regina",
    "Saskatoon",
    "Winnipeg",
    "Toronto",
  ],
  /**
   * Google Business Profile as a permanent Maps CID link (resolved from https://maps.app.goo.gl/JuYorzSEJJQzCMPE6,
   * place 0xe21b985d13bfbcb7). Coordinates are the pin on that listing.
   */
  googleReviewsUrl: "https://www.google.com/maps?cid=16292783602473614519",
  geo: { latitude: 53.4960792, longitude: -113.4164047 },
  /** Official profiles, as linked from the live guardiumsecurity.com header/footer. Also the JSON-LD sameAs list. */
  social: [
    { label: "Facebook", href: "https://www.facebook.com/GuardiumServices/" },
    { label: "Instagram", href: "https://www.instagram.com/security.guardium/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/guardium-security-services-ltd/" },
    // The Guardium Group channel: shown in the footer, but listed under parentOrganization in the JSON-LD.
    { label: "YouTube", href: "https://www.youtube.com/@GuardiumGroup", group: true },
  ],
} as const;
