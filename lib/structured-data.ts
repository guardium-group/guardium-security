import { services } from "@/lib/catalog";
import { socialArtwork } from "@/lib/artwork";
import { faqs } from "@/lib/faqs";
import { site } from "@/lib/site";

/**
 * schema.org JSON-LD for the homepage: the business (LocalBusiness) and the website.
 * Built from lib/site.ts so the phone, address and service area stay in one place.
 * No Review/AggregateRating: Google doesn't show self-published reviews for a LocalBusiness.
 */
const isGroup = (s: (typeof site.social)[number]) => "group" in s && s.group;
const companySocial = site.social.filter((s) => !isGroup(s));
const groupSocial = site.social.filter(isGroup);

export function homeJsonLd() {
  const business = `${site.url}/#business`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": business,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: `${site.url}/images/partners/security_logo.png`,
        image: new URL(socialArtwork.url, site.url).href,
        description:
          "Edmonton-based security company providing static guards, mobile vehicle patrols, event security, fire/flood/gas watches, private protection, and CCTV and access control.",
        telephone: site.phone.full,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
        hasMap: site.googleReviewsUrl,
        areaServed: site.serviceArea,
        sameAs: [...companySocial.map((s) => s.href), site.googleReviewsUrl],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        parentOrganization: {
          "@type": "Organization",
          name: "Guardium Group of Companies",
          sameAs: groupSocial.map((s) => s.href),
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Security services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.detail,
              url: `${site.url}/services/${s.slug}`,
              provider: { "@id": business },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": business },
        inLanguage: "en-CA",
      },
      {
        // Google limits FAQ rich results to gov/health sites, but Bing and AI answer engines still read this.
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/** JSON.stringify doesn't escape `<`; replace it so the payload can't close the script tag (per the Next.js JSON-LD guide). */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
