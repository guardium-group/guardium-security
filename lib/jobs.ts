export const careersEmail = "parth@guardiumgroup.com";

type JobSection = {
  heading: string;
  items: string[];
};

type Job = {
  slug: string;
  title: string;
  open: boolean;
  summary: string;
  employment: string;
  location?: string;
  pay?: string;
  schedule: string;
  sections: JobSection[];
  application: string;
  screeningQuestions?: string[];
};

// Source: the two Guardium Security postings in marketing/jobs.
const jobs: Job[] = [
  {
    slug: "concierge-customer-service",
    title: "Concierge Customer Service",
    open: true,
    summary: "Welcome residents and guests at a luxury residential community in Edmonton. You'll be a familiar face in the building, helping with everyday requests and keeping the property running smoothly and safely.",
    employment: "Full-time",
    location: "Edmonton, Alberta · In person",
    pay: "CA$15.00–CA$17.50 per hour",
    schedule: "8- to 12-hour shifts. Day, evening, overnight, weekday, weekend and holiday shifts are available.",
    sections: [
      {
        heading: "Responsibilities",
        items: [
          "Welcome residents, guests and contractors, build rapport with residents, and keep the lobby and common areas welcoming.",
          "Help with move-ins, move-outs, deliveries, contractor access and day-to-day resident questions. Notice and flag small problems before they become bigger ones.",
          "Monitor building access, patrols, CCTV, fire panels and other life-safety systems. Respond calmly to resident concerns, alarms and emergencies.",
          "Record daily activity and incidents using mobile reporting software, and coordinate with property management and Guardium Operations.",
          "Help residents and guests follow property policies with tact and respect.",
        ],
      },
      {
        heading: "Requirements",
        items: [
          "Valid Alberta Security Services Licence and current Standard First Aid and CPR/AED certification.",
          "Legal authorization to work in Canada.",
          "Strong spoken and written English, a professional presence and a warm, service-focused approach.",
          "Ability to stay calm and solve problems under pressure.",
          "Comfortable using smartphones, tablets and mobile reporting software.",
          "Able to stand and walk for extended periods, including outdoor patrols in all weather.",
        ],
      },
      {
        heading: "Preferred experience",
        items: [
          "Concierge, front-desk, hospitality or high-touch customer service experience.",
          "Work in a residential or condominium community.",
          "Conflict resolution, de-escalation, incident reporting, CCTV or access control monitoring.",
        ],
      },
      {
        heading: "What Guardium offers",
        items: [
          "Full-time employment with overtime opportunities, paid training and room to advance.",
          "A supportive operations team, modern reporting equipment and employee recognition programs.",
          "A diverse, inclusive workplace.",
        ],
      },
    ],
    application: "Guardium Security is an equal opportunity employer. We contact applicants selected for an interview.",
    screeningQuestions: [
      "Do you have a valid Standard First Aid and CPR/AED certification?",
      "Are you legally authorized to work in Canada?",
      "Can you work days, evenings, overnights, weekends and holidays?",
      "Do you have concierge, hospitality, residential or customer service experience?",
      "Are you comfortable using smartphones, tablets and mobile reporting software?",
      "Have you worked in a customer-facing role that required warm, professional communication?",
    ],
  },
  {
    slug: "tactical-security-guard",
    title: "Tactical Security Guard – Mall & Plaza Sites",
    open: true,
    summary: "Work with site staff, clients and the public to keep retail plazas and malls safe and welcoming. The role includes exterior patrols, incident response, wellness checks and verbal de-escalation.",
    employment: "Full-time",
    schedule: "8-, 10- or 12-hour day and night shifts, including weekends and statutory holidays. Immediate start.",
    sections: [
      {
        heading: "Responsibilities",
        items: [
          "Patrol mall and plaza grounds, conduct wellness checks on client property, and enforce property trespass policies with verbal de-escalation as the first response.",
          "Respond to, investigate and report incidents to the supervisor or operations manager.",
          "Write incident reports using company software, maintain shift logs and flag issues in end-of-shift summaries.",
          "Cover different retail sites as needed, including last-minute or emergency coverage. Help with briefings, orientation and guard training.",
          "Coordinate with Operations Support on supplies, training and administrative needs. Maintain familiarity with COR and occupational health and safety requirements and keep site equipment in working order.",
        ],
      },
      {
        heading: "Requirements",
        items: [
          "Current Alberta Security Licence, at least one year of tactical security experience and reliable transportation to assigned sites.",
          "Use of Force training (CTSS or PPCT) and current Level C First Aid/CPR/AED certification.",
          "Strong verbal de-escalation skills, experience handling confrontations calmly, and strong spoken and written English.",
          "Available for day and night shifts, weekends and statutory holidays.",
          "Comfortable using smartphone apps for site instructions, GPS and reporting.",
        ],
      },
      {
        heading: "Preferred experience",
        items: [
          "Nonviolent Crisis Intervention (NVCI) training or AGLC certifications such as ProTech, ProServe, SellSafe or QCW.",
          "Familiarity with Alberta's Security Services and Investigators Act, experience working with law enforcement or interest in ongoing training.",
        ],
      },
      {
        heading: "What Guardium offers",
        items: [
          "Company-provided uniform and equipment.",
          "Advancement opportunities and employee recognition programs.",
        ],
      },
    ],
    application: "Attach your résumé and confirm whether you have reliable transportation to the work site. Only applicants who submit a résumé will be considered.",
  },
];

export const openJobs = jobs.filter((job) => job.open);
