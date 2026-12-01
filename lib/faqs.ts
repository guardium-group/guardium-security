import { site } from "@/lib/site";

/**
 * The four FAQs from the about-us page on guardiumsecurity.com, rewritten answer-first so search and AI
 * engines can lift the first sentence as the answer. Used by the FAQ section and the FAQPage JSON-LD.
 */
export const faqs: { q: string; a: string }[] = [
  {
    q: "What types of security services do you offer?",
    a: "We provide six core services: static security guards, mobile vehicle patrols, event security, fire, flood and gas watches, private protection, and CCTV and access control with 24/7 monitoring. Most clients combine them, for example guards on site during the day and patrols overnight, and we size each plan to the site, the risk and the budget.",
  },
  {
    q: "How experienced are your security guards?",
    a: "Our team brings more than 25 years of combined experience in the security industry, with officers from law enforcement, military and private security backgrounds. Every officer is licensed and certified in First Aid Level C and CPR/AED, and our Alberta officers complete Alberta Basic Security Training (ABST).",
  },
  {
    q: "What is your emergency response protocol?",
    a: "Every site we protect runs on a defined emergency response protocol. Our officers are trained for a range of emergencies, put the safety of people first, coordinate with police, fire and EMS when needed, and keep you informed through clear communication channels, backed by 24/7 dispatch.",
  },
  {
    q: "What are your pricing and contract terms?",
    a: `Pricing is competitive and transparent, and contract terms are flexible. Because cost depends on the service, the hours and the number of officers, we quote every job individually: call ${site.phone.display} or send your details for a free, no-obligation quote.`,
  },
];
