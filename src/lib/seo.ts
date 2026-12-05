import type { Metadata } from "next";
import {
  CONTENT_UPDATED,
  OG_IMAGE,
  OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL
} from "./siteConfig";

interface PageMetadataOptions {
  /** Page title without the brand suffix — the root template appends it. */
  title: string;
  description: string;
  /** Root-relative path, e.g. "/services" or "/" for the homepage. */
  path: string;
  keywords?: string[];
  /** ISO date (YYYY-MM-DD) used for the sitemap and JSON-LD freshness signal. */
  modified?: string;
}

/** Keeps meta descriptions inside the ~160 character SERP snippet window. */
function clampDescription(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const end = lastSpace > 80 ? lastSpace : cut.length;
  return `${cut.slice(0, end).trimEnd()}…`;
}

/**
 * Builds per-page metadata with a self-referencing canonical, correct OpenGraph
 * URL and the shared 1200x630 social card.
 *
 * Canonical URLs are intentionally set per page rather than in the root layout:
 * an inherited canonical would point every route at the homepage.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  modified = CONTENT_UPDATED
}: PageMetadataOptions): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const metaDescription = clampDescription(description);

  return {
    title,
    description: metaDescription,
    keywords,
    alternates: {
      canonical: path
    },
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title,
      description: metaDescription,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: metaDescription,
      images: [OG_IMAGE]
    },
    other: {
      "last-modified": modified
    }
  };
}
