import { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicesData } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import {
  BreadcrumbJsonLd,
  FaqJsonLd,
  ServiceJsonLd,
  WebPageJsonLd
} from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { CONTENT_UPDATED, SITE_PUBLISHED } from "@/lib/siteConfig";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    return {
      title: "Service Not Found"
    };
  }

  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    keywords: [
      service.shortTitle,
      service.badge,
      "AI workflow consulting",
      "cost-effective enterprise AI",
      "cloud migration",
      "IT consulting services",
      "Cortex Grid"
    ]
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const path = `/services/${service.slug}`;

  return (
    <main>
      <ServiceJsonLd service={service} />
      <FaqJsonLd faqs={service.faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.shortTitle, path }
        ]}
      />
      <WebPageJsonLd
        path={path}
        name={service.title}
        description={service.description}
        dateModified={CONTENT_UPDATED}
        datePublished={SITE_PUBLISHED}
      />
      <ServiceDetailTemplate service={service} />
    </main>
  );
}
