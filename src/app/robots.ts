import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Only the API is private. /_next/ MUST stay crawlable: Googlebot needs the
      // CSS/JS bundles to render pages, and blocking them is a known cause of
      // "Crawled - currently not indexed".
      disallow: ["/api/"]
    },
    sitemap: `${SITE_URL}/sitemap.xml`
    // No `host`: that directive is Yandex-only and takes a bare hostname, not a URL.
  };
}
