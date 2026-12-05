import { servicesData } from "@/data/servicesData";
import {
  CONTACT_EMAIL,
  CONTENT_UPDATED_LABEL,
  LEGAL_NAME,
  LICENSE_NUMBER,
  PHONE_DISPLAY,
  SITE_NAME,
  SITE_PUBLISHED_LABEL,
  SITE_URL
} from "@/lib/siteConfig";

/**
 * llms-full.txt — the expanded companion to llms.txt. It carries the same
 * canonical facts plus the full text of every service page (capabilities,
 * metrics, methodology, tech stack, FAQs and case-study outcomes) so answer
 * engines can quote the site without rendering JavaScript.
 */
export function GET() {
  const serviceSections = Object.values(servicesData)
    .map((service) => {
      const pillars = service.keyPillars
        .map(
          (pillar) =>
            `### ${pillar.title}\n\n${pillar.description}\n\n${pillar.features
              .map((feature) => `- ${feature}`)
              .join("\n")}`
        )
        .join("\n\n");

      const benefits = service.benefits
        .map(
          (benefit) =>
            `- ${benefit.metric} — ${benefit.label}: ${benefit.description}`
        )
        .join("\n");

      const methodology = service.methodology
        .map(
          (step) =>
            `${step.step}. **${step.title}** — ${step.description} Deliverable: ${step.deliverable}.`
        )
        .join("\n");

      const faqs = service.faqs
        .map((faq) => `### ${faq.question}\n\n${faq.answer}`)
        .join("\n\n");

      const tech = service.techStack
        .map((item) => `- ${item.name} (${item.category})`)
        .join("\n");

      return `## ${service.title}

URL: ${SITE_URL}/services/${service.slug}

${service.description}

**Engagement focus:** ${service.tagline}

### Reported outcomes

${benefits}

${pillars}

### Implementation methodology

${methodology}

### Technologies deployed

${tech}

### Case study: ${service.caseStudy.client} (${service.caseStudy.industry})

- Challenge: ${service.caseStudy.challenge}
- Solution: ${service.caseStudy.solution}
- Results: ${service.caseStudy.results.join("; ")}

### Frequently asked questions

${faqs}`;
    })
    .join("\n\n---\n\n");

  const body = `# ${SITE_NAME} — full site reference

> Enterprise IT consulting and cost-governed AI operations: cloud migrations, FinOps, sovereign RAG, workplace email, custom software, and 24/7 managed IT.

## Canonical facts

- Legal name: ${LEGAL_NAME}
- Website: ${SITE_URL}
- Email: ${CONTACT_EMAIL}
- Phone: ${PHONE_DISPLAY}
- Trade license: ${LICENSE_NUMBER}
- Location: Ras Al Khaimah, United Arab Emirates
- Service area: Global
- Published: ${SITE_PUBLISHED_LABEL}
- Last updated: ${CONTENT_UPDATED_LABEL}

## Company

Cortex Grid Consulting FZ-LLC helps mid-market and enterprise organizations modernize IT infrastructure, optimize multi-cloud expenditure, and scale production AI workflows with predictable token economics and zero IP leakage. The practice is organized around four principles: empirical FinOps over hype, absolute data sovereignty, senior-architect direct access, and 24/7 support SLAs.

## Contact and conversion

- Consultation booking: ${SITE_URL}/contact
- Phone: ${PHONE_DISPLAY}
- Email: ${CONTACT_EMAIL}
- AI Efficiency Audit: ${SITE_URL}/services/ai-operations
- AI ROI Calculator: ${SITE_URL}/roi-calculator

## Services

${serviceSections}

## Legal

- Privacy Policy: ${SITE_URL}/privacy — data sovereignty pledge, no training on client data, GDPR/CCPA alignment, last updated October 2026.
- Terms of Service: ${SITE_URL}/terms — engagement scope, IP ownership, disclaimers, governing law (UAE, Ras Al Khaimah).
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
