import type { QuoteKind } from "@/components/home/quote-context";
import { artwork } from "@/lib/artwork";

type CatalogueEntry = {
  slug: string;
  name: string;
  title?: string;
  tagline: string;
  detail: string;
  image: string;
  alt: string;
  overview: string;
  coverage: readonly string[];
  quoteDetails: string;
};

type ServiceKind = Extract<QuoteKind, "static-guards" | "mobile-patrol" | "event-security" | "fire-watch" | "private-protection" | "cctv">;
type Service = CatalogueEntry & { kind: ServiceKind; cta: string };
type Industry = CatalogueEntry & { serviceKinds: readonly ServiceKind[] };

export const services: readonly Service[] = [
  {
    slug: "static-guards",
    kind: "static-guards",
    name: "Static guards",
    cta: "Quote static guards",
    tagline: "Uniformed officers, on site and visible",
    detail: "Professionally trained security officers providing a visible deterrent and immediate on-site response for your facility.",
    ...artwork["static-guards"],
    overview: "An on-site officer can staff a fixed post, make rounds within the property, and give tenants, employees, and visitors a visible point of contact. Plan coverage around the entrances, shifts, and incident procedures that matter to your facility.",
    coverage: [
      "Staff entrances and visitor desks, check access permissions, and coordinate with your site team.",
      "Perform agreed rounds of common areas, doors, and other designated points.",
      "Record incidents and escalate concerns in line with your site instructions.",
    ],
    quoteDetails: "Include your address, the posts that need coverage, shift hours, and the duties you expect at each post.",
  },
  {
    slug: "mobile-patrols",
    kind: "mobile-patrol",
    name: "Mobile vehicle patrols",
    cta: "Quote mobile patrols",
    tagline: "Construction sites, condos, commercial and retail",
    detail: "Marked patrol vehicles running regular perimeter checks, so your site is seen to all night, not just once.",
    ...artwork["mobile-patrols"],
    overview: "Mobile patrols are suited to sites that need regular checks across a broad perimeter or several addresses. Guards can check agreed points, record what they observe, and notify your designated contact when an issue needs attention.",
    coverage: [
      "Scheduled perimeter, access-point, and lock-up checks across one or more sites.",
      "Alarm response and call-outs using the access and escalation procedures agreed with your team.",
      "Wellness checks and parking enforcement within the agreed site scope and applicable rules.",
    ],
    quoteDetails: "Include each site address, preferred timing or frequency, gate access details, and whether you need scheduled patrols, alarm response, or both.",
  },
  {
    slug: "event-security",
    kind: "event-security",
    name: "Event security",
    cta: "Quote event security",
    tagline: "Crowds, access control and liquor licence compliance",
    detail: "End-to-end event security and venue safety for any scale of event, from a charity gala to a festival.",
    ...artwork["event-security"],
    overview: "Plan security around how guests arrive, move through the venue, and leave. Guardium can help event organisers identify which entrances, queues, and restricted areas need staffing and agree how security will coordinate with venue staff.",
    coverage: [
      "Support entrance management, guest flow, ticket or credential checks, and restricted-area access.",
      "Coordinate with organisers on crowd concerns, incident reporting, and escalation.",
      "Plan coverage around venue rules, licensed areas, and arrival and departure peaks.",
    ],
    quoteDetails: "Include the venue, event dates and hours, expected attendance, access points, and whether alcohol will be served.",
  },
  {
    slug: "fire-flood-gas-watches",
    kind: "fire-watch",
    name: "Fire, flood & gas watches",
    cta: "Quote a hazard watch",
    tagline: "When alarms are offline for maintenance or construction",
    detail: "Certified hazard watch personnel providing continuous monitoring until your systems are back online.",
    ...artwork["fire-flood-gas-watches"],
    overview: "A temporary watch gives your facility a designated observer when a system is out of service. Agree the affected areas, reporting intervals, and escalation contacts with your facility team before coverage begins.",
    coverage: [
      "Monitor the agreed areas during planned maintenance, construction, or an unplanned outage.",
      "Log rounds and report signs of a problem to the designated contacts according to site instructions.",
      "Coordinate start and end times around the outage and the facility team’s restoration plan.",
    ],
    quoteDetails: "Include the site address, affected system and areas, outage window, and any watch instructions from your facility team or the relevant authority.",
  },
  {
    slug: "private-investigation-protection",
    kind: "private-protection",
    name: "Private protection",
    title: "Private investigation and protection",
    cta: "Quote private protection",
    tagline: "Individuals, executives and high-value transfers",
    detail: "Discreet close protection and private investigation services tailored to the person or asset.",
    ...artwork["private-investigation-protection"],
    overview: "Start with a private discussion of the assignment, expected outcome, and timing. Guardium can scope close protection or an investigation based on the circumstances, the permissions available, and the appropriate reporting arrangements.",
    coverage: [
      "Discuss close protection needs for individuals, executives, or sensitive transfers.",
      "Scope a private investigation around the assignment and reporting needs.",
      "Agree points of contact and how sensitive information will be handled before work begins.",
    ],
    quoteDetails: "Share a brief description of the request, relevant dates and locations, and a safe way to reach you. Keep sensitive case details for the follow-up conversation.",
  },
  {
    slug: "cctv-access-control",
    kind: "cctv",
    name: "CCTV & access control",
    cta: "Quote CCTV & access control",
    tagline: "Camera towers, IP cameras and smart card access",
    detail: "Installation and 24/7 monitoring of video surveillance and access control, with a documented audit trail.",
    ...artwork["cctv-access-control"],
    overview: "Start with which areas you need to see, which doors you need to control, and who should be notified about an event. Discuss camera coverage, credential rules, and whether the system needs an on-site response from guards or mobile patrols.",
    coverage: [
      "Discuss IP cameras, temporary camera towers, and surveillance monitoring for the site.",
      "Plan smart-card access around staff, contractor, visitor, and restricted-area policies.",
      "Coordinate alerts and incident follow-up with the people who handle day-to-day site operations.",
    ],
    quoteDetails: "Include your address, the areas or entrances to cover, the equipment already in place, and your preferred monitoring and response arrangements.",
  },
];

export const industries: readonly Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    tagline: "Security for patient-facing facilities",
    detail: "Support for clinics and healthcare facilities that need a welcoming public entrance and controlled access to staff areas.",
    ...artwork.healthcare,
    overview: "A busy waiting area and a restricted staff entrance serve different purposes. Coverage should reflect how patients, staff, contractors, and visitors move through the facility, with clear escalation procedures that fit the way the site operates.",
    coverage: [
      "Define which public entrances, waiting areas, and staff-only doors need attention during operating hours.",
      "Plan for lone workers, evening departures, and how staff can reach security when needed.",
      "Agree escalation contacts and separate routine security reporting from clinical information.",
    ],
    quoteDetails: "Share the facility type, public hours, entrances and restricted areas, and the hours when your staff need support.",
    serviceKinds: ["static-guards", "mobile-patrol", "cctv"],
  },
  {
    slug: "commercial-yards",
    name: "Commercial yards",
    tagline: "Perimeter and gate coverage for outdoor assets",
    detail: "Security for storage lots, fleet yards, and outdoor equipment compounds with exposed boundaries.",
    ...artwork["commercial-yards"],
    overview: "Coverage for an open yard starts at the gate and extends to fencing, vehicles, equipment, and storage areas beyond it. Align routine checks with overnight access, early dispatch, and the points that are hardest for staff to see.",
    coverage: [
      "Agree which gates, fences, parking bays, and storage points should be checked.",
      "Define who can enter after hours and how officers should handle an unexpected arrival.",
      "Identify where cameras or a mobile tower can support patrols across larger areas.",
    ],
    quoteDetails: "Provide the site layout, gate hours, equipment or fleet locations, and any parts of the yard that need extra attention.",
    serviceKinds: ["mobile-patrol", "static-guards", "cctv"],
  },
  {
    slug: "retail-shopping-centres",
    name: "Retail and shopping centres",
    tagline: "Visible security for public-facing sites",
    detail: "Coverage for shops, plazas, and malls around customer traffic, deliveries, and closing procedures.",
    ...artwork["retail-shopping-centres"],
    overview: "Retail sites have distinct demands on the sales floor, at the service entrance, and in parking areas. Plan where an officer should be visible to shoppers and staff, and how the team should coordinate during incidents and at close.",
    coverage: [
      "Staff public-facing areas at agreed times and make rounds of common areas.",
      "Plan opening and closing checks for entrances, parking areas, and delivery doors.",
      "Agree incident-reporting and escalation procedures with property management and tenants.",
    ],
    quoteDetails: "Share trading hours, peak periods, whether the site is a single store or multi-tenant property, and your recurring security concerns.",
    serviceKinds: ["static-guards", "mobile-patrol", "event-security", "cctv"],
  },
  {
    slug: "logistics-warehousing",
    name: "Logistics and warehousing",
    tagline: "Access control around docks and freight movement",
    detail: "Security for distribution centres and warehouses where drivers, visitors, and staff share access points.",
    ...artwork["logistics-warehousing"],
    overview: "Vehicle access and shift changes shape the coverage a warehouse needs. Set clear procedures for driver check-in, who can enter loading and storage areas, and how the team should flag unexpected activity around doors or the yard.",
    coverage: [
      "Plan visitor and contractor entry around staff, freight, and delivery schedules.",
      "Identify dock doors, staging areas, and parking points for routine checks.",
      "Coordinate camera coverage and incident reporting with warehouse operations.",
    ],
    quoteDetails: "Include dock and gate locations, freight and shift schedules, existing credential procedures, and known gaps in after-hours coverage.",
    serviceKinds: ["static-guards", "mobile-patrol", "cctv"],
  },
  {
    slug: "property-management-residential",
    name: "Property management and residential",
    tagline: "Coverage for shared spaces and residential access",
    detail: "Security for condominiums and managed residential properties, from lobby access to parkades and common areas.",
    ...artwork["property-management-residential"],
    overview: "Residential security works alongside building management and resident routines. Agree how officers interact with residents, guests, and trades, when they check common areas, and where to escalate concerns or urgent incidents.",
    coverage: [
      "Coordinate lobby and entrance coverage with visitor, delivery, and contractor policies.",
      "Plan patrols of parkades, common spaces, and shared entrances at agreed times.",
      "Identify who should receive incident reports and where temporary watches may be needed during system outages.",
    ],
    quoteDetails: "Share the building type, number of entrances, staffed hours, access policies, and the spaces where concerns occur most often.",
    serviceKinds: ["static-guards", "mobile-patrol", "fire-watch", "cctv"],
  },
  {
    slug: "industrial-commercial-facilities",
    name: "Industrial and commercial facilities",
    tagline: "Site security built around shifts and operations",
    detail: "Security for plants, industrial properties, and commercial facilities with distinct access rules and operating schedules.",
    ...artwork["industrial-commercial-facilities"],
    overview: "Facilities often need staff, vendors, and visitors to take different paths through the site. Define how security will support daily access, shift handovers, and site inductions while coordinating with the people responsible for operational and life-safety systems.",
    coverage: [
      "Set entry and reporting procedures for contractors, visitors, and vehicles.",
      "Coordinate fixed posts and patrol routes around production and maintenance schedules.",
      "Plan temporary monitoring during agreed disruptions to building systems.",
    ],
    quoteDetails: "Provide the operating schedule, critical doors or zones, site induction requirements, and any planned maintenance or coverage gaps.",
    serviceKinds: ["static-guards", "mobile-patrol", "fire-watch", "private-protection", "cctv"],
  },
  {
    slug: "construction",
    name: "Construction",
    tagline: "Security that changes as the project progresses",
    detail: "Coverage for active construction sites, stored materials, and temporary access points during and outside working hours.",
    ...artwork.construction,
    overview: "The security layout changes as fencing moves, materials arrive, and buildings are enclosed. Build coverage around the current stage of the project and review gate access and patrol points when the site changes.",
    coverage: [
      "Agree patrol checks around perimeter fencing, gates, storage, and areas left unattended.",
      "Plan for delivery windows, early starts, weekend access, and contractor changes.",
      "Discuss temporary cameras or hazard watches where project conditions call for extra coverage.",
    ],
    quoteDetails: "Provide the site address, project stage, site hours, current fencing and access points, and any overnight storage or system outages.",
    serviceKinds: ["mobile-patrol", "static-guards", "fire-watch", "cctv"],
  },
];
