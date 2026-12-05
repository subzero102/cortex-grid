import { servicesData } from "@/data/servicesData";
import {
  CONTACT_EMAIL,
  CONTENT_UPDATED_LABEL,
  LEGAL_NAME,
  LICENSE_NUMBER,
  PHONE_DISPLAY,
  SITE_NAME,
  SITE_PUBLISHED_LABEL,
  SITE_URL,
  WHATSAPP_URL
} from "@/lib/siteConfig";

/**
 * llms.txt — a compact, machine-readable index of the site for AI crawlers and
 * answer engines. Generated from servicesData so it cannot drift from the
 * rendered service pages.
 */
export function GET() {
  const services = Object.values(servicesData)
    .map(
      (service) =>
        `- [${service.title}](${SITE_URL}/services/${service.slug}): ${service.tagline}`
    )
    .join("\n");

  const body = `# ${SITE_NAME}

> Enterprise IT consulting and cost-governed AI operations for mid-market and enterprise organizations: cloud migrations, FinOps, sovereign RAG, workplace email, custom software, and 24/7 managed IT.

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

## Services

${services}

## Pages

- [Home](${SITE_URL}/): Company overview, four consulting pillars, testimonials and consultation booking.
- [About](${SITE_URL}/about): Mission, architectural philosophy, data governance and privacy/regulatory alignment.
- [Services Directory](${SITE_URL}/services): All six practice areas with outcomes and links to technical detail.
- [AI ROI Calculator](${SITE_URL}/roi-calculator): Interactive estimate of token-cost savings from semantic caching and model routing.
- [Contact](${SITE_URL}/contact): Consultation booking form and direct contact details.
- [Privacy Policy](${SITE_URL}/privacy): Data sovereignty pledge, retention practices and GDPR/CCPA alignment.
- [Terms of Service](${SITE_URL}/terms): Engagement scope, IP ownership, disclaimers and governing law.

## Optional

- [Full site reference (llms-full.txt)](${SITE_URL}/llms-full.txt): Expanded service, methodology, FAQ and case-study text for retrieval systems.

## Contact

- Email: ${CONTACT_EMAIL}
- Phone: ${PHONE_DISPLAY}
- WhatsApp: ${WHATSAPP_URL}
- Consultation: ${SITE_URL}/contact
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
