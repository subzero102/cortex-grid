import type { FAQItem } from "@/data/servicesData";

export const CONTACT_STEPS = [
  {
    step: "Step 1 — within 24 hours",
    title: "A senior architect reads your enquiry",
    description:
      "Your message is triaged by the architect who would run the engagement, not a lead-qualification bot. You get a reply with a proposed agenda plus two or three consultation slots in your time zone."
  },
  {
    step: "Step 2 — the 45-minute discovery call",
    title: "Scope, constraints and a written next step",
    description:
      "We discuss one business outcome, your current stack and the constraints that matter (data residency, procurement, existing vendors). Within two working days you receive a short written summary: the problem as we understand it, the options, and an indicative timeline and budget band."
  },
  {
    step: "Step 3 — audit, project or retainer",
    title: "Start with a fixed-scope deliverable",
    description:
      "Most engagements begin with a fixed-scope 48-Hour AI Efficiency Audit or a cloud cost and architecture review. From there you either run the implementation project with us or take the written plan to your own team — both are normal outcomes."
  }
] as const;

export const contactFaqs: FAQItem[] = [
  {
    question: "How quickly can an engagement start?",
    answer:
      "Discovery calls are usually scheduled within two to three business days of your enquiry, and the 48-Hour AI Efficiency Audit starts on the working day after intake. Larger implementation projects begin once scope and a mutual NDA are agreed; we quote a start date in the discovery summary rather than a range."
  },
  {
    question: "What should we prepare before the first call?",
    answer:
      "One business outcome you want to change, rough seat or usage counts, and your current monthly spend on cloud or model APIs. An architecture sketch helps but is optional. Nothing confidential is needed for the first conversation — we deliberately scope before we ask for diagrams, logs or prompts."
  },
  {
    question: "Do you sign an NDA before reviewing our architecture?",
    answer:
      "Yes. A mutual NDA is executed before any architecture diagrams, logs, prompt libraries or cost exports are shared. The discovery call itself is designed to work without confidential material, so procurement can move in parallel with the technical conversation."
  },
  {
    question: "Which engagement models do you offer?",
    answer:
      "Three: a fixed-scope audit (for example the 48-Hour AI Efficiency Audit), a project engagement with defined deliverables and milestones, and an ongoing managed or vCIO retainer that includes 24/7/365 proactive monitoring and escalation. Retainers are month-to-month after the initial term."
  },
  {
    question: "Where is Cortex Grid Consulting based, and which regions do you cover?",
    answer:
      "Cortex Grid Consulting FZ-LLC is registered in Ras Al Khaimah, United Arab Emirates (licence 47038066) and works as a remote-first team. Current engagements span the US, Canada, the UK, the EU, India and the wider Gulf, with delivery calls scheduled to overlap each client's working day."
  },
  {
    question: "Who handles partnerships, procurement and vendor onboarding?",
    answer:
      "Email alliances@cortexgridconsulting.com for partnership, procurement and vendor-onboarding requests; the same inbox handles technical enquiries. For anything time-critical, call or message the number listed on this page — WhatsApp is monitored during Gulf business hours and escalated to the on-call architect outside them."
  }
];
