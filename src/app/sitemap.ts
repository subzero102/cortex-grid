import { MetadataRoute } from "next";
import { servicesData } from "@/data/servicesData";
import { CONTENT_UPDATED, LEGAL_UPDATED, SITE_URL } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  // Fixed dates instead of new Date(): a build-time timestamp changes on every
  // deploy and tells crawlers nothing about when the content actually changed.
  const contentUpdated = new Date(`${CONTENT_UPDATED}T00:00:00.000Z`);
  const legalUpdated = new Date(`${LEGAL_UPDATED}T00:00:00.000Z`);

  // Core static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 1.0
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: `${SITE_URL}/roi-calculator`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.7
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: legalUpdated,
      changeFrequency: "yearly",
      priority: 0.3
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: legalUpdated,
      changeFrequency: "yearly",
      priority: 0.3
    }
  ];

  // Service detail dynamic pages
  const serviceRoutes: MetadataRoute.Sitemap = Object.keys(servicesData).map(
    (slug) => ({
      url: `${SITE_URL}/services/${slug}`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.95
    })
  );

  return [...staticRoutes, ...serviceRoutes];
}
