import React from "react";
import { FAQItem, ServiceData } from "@/data/servicesData";
import {
  CONTACT_EMAIL,
  LEGAL_NAME,
  LICENSE_NUMBER,
  ORGANIZATION_ID,
  PHONE_NUMBER,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID
} from "@/lib/siteConfig";

/**
 * Renders JSON-LD with `<` escaped, per the Next.js JSON-LD guidance, so no
 * string in the payload can break out of the script tag.
 */
function JsonLdScript({ id, data }: { id?: string; data: unknown }) {
  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c")
      }}
    />
  );
}

export const OrganizationJsonLd: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        identifier: {
          "@type": "PropertyValue",
          name: "License Number",
          value: LICENSE_NUMBER
        },
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/cortex-grid-website-logo.png`
        },
        image: `${SITE_URL}/og-image.png`,
        email: CONTACT_EMAIL,
        telephone: `+${PHONE_NUMBER}`,
        description:
          "Enterprise IT consulting and cost-governed AI operations for mid-market and enterprise organizations.",
        knowsAbout: [
          "Enterprise AI operations",
          "LLM token cost optimization",
          "Semantic caching",
          "Retrieval-augmented generation",
          "Multi-cloud FinOps",
          "Microsoft 365 migration",
          "Managed IT services"
        ],
        address: {
          "@type": "PostalAddress",
          addressCountry: "AE",
          addressRegion: "Ras Al Khaimah"
        },
        sameAs: [
          "https://www.linkedin.com/company/cortex-grid-consulting",
          "https://github.com/cortex-grid"
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: `+${PHONE_NUMBER}`,
            email: CONTACT_EMAIL,
            contactType: "customer service",
            areaServed: ["Global", "US", "CA", "GB", "EU", "IN"],
            availableLanguage: ["en"]
          }
        ]
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "en",
        publisher: { "@id": ORGANIZATION_ID }
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#professionalService`,
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        parentOrganization: { "@id": ORGANIZATION_ID },
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        telephone: `+${PHONE_NUMBER}`,
        email: CONTACT_EMAIL,
        priceRange: "$$$$",
        openingHours: "Mo-Su 00:00-23:59",
        address: {
          "@type": "PostalAddress",
          addressCountry: "AE",
          addressRegion: "Ras Al Khaimah"
        },
        areaServed: ["Global", "US", "CA", "GB", "EU", "IN"],
        description:
          "Enterprise IT Consulting & Cost-Effective AI Operations, multi-cloud migrations, FinOps, and sovereign RAG architectures."
      }
    ]
  };

  return <JsonLdScript id="organization-jsonld" data={schema} />;
};

export const ServiceJsonLd: React.FC<{ service: ServiceData }> = ({ service }) => {
  const serviceUrl = `${SITE_URL}/services/${service.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}/#service`,
    name: service.title,
    serviceType: service.shortTitle,
    description: service.description,
    url: serviceUrl,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.shortTitle} Capabilities`,
      itemListElement: service.keyPillars.map((pillar, idx) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: pillar.title,
          description: pillar.description
        },
        position: idx + 1
      }))
    }
  };

  return <JsonLdScript id="service-jsonld" data={schema} />;
};

export const FaqJsonLd: React.FC<{ faqs: FAQItem[] }> = ({ faqs }) => {
  if (faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return <JsonLdScript id="faq-jsonld" data={schema} />;
};

export interface BreadcrumbItem {
  name: string;
  /** Root-relative path. */
  path: string;
}

export const BreadcrumbJsonLd: React.FC<{ items: BreadcrumbItem[] }> = ({
  items
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`
    }))
  };

  return <JsonLdScript id="breadcrumb-jsonld" data={schema} />;
};

interface WebPageJsonLdProps {
  path: string;
  name: string;
  description: string;
  dateModified: string;
  datePublished?: string;
}

export const WebPageJsonLd: React.FC<WebPageJsonLdProps> = ({
  path,
  name,
  description,
  dateModified,
  datePublished
}) => {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}/#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    author: { "@id": ORGANIZATION_ID },
    reviewedBy: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    dateModified,
    ...(datePublished ? { datePublished } : {})
  };

  return <JsonLdScript id="webpage-jsonld" data={schema} />;
};

export const RoiCalculatorJsonLd: React.FC = () => {
  const url = `${SITE_URL}/roi-calculator`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}/#webapp`,
    name: "AI ROI Calculator",
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript",
    description:
      "Estimate monthly and annual savings from semantic caching, small-language-model routing and token-budget controls for enterprise LLM workloads.",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    }
  };

  return <JsonLdScript id="roi-calculator-jsonld" data={schema} />;
};
