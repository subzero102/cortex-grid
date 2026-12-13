import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FaqJsonLd, RoiCalculatorJsonLd, WebPageJsonLd } from "@/components/seo/JsonLd";
import { CONTENT_UPDATED, SITE_PUBLISHED } from "@/lib/siteConfig";
import { pageMetadata } from "@/lib/seo";
import { roiFaqs } from "./faqs";

export const metadata: Metadata = pageMetadata({
  title: "AI ROI Calculator — Token Cost Savings",
  description:
    "Estimate monthly and annual savings from semantic caching, small-language-model routing and token-budget controls for enterprise LLM workloads.",
  path: "/roi-calculator",
  keywords: [
    "AI ROI calculator",
    "LLM token cost calculator",
    "semantic caching savings",
    "AI FinOps",
    "LLM cost optimization"
  ]
});

export default function RoiCalculatorLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <>
      <WebPageJsonLd
        path="/roi-calculator"
        name="AI ROI Calculator — Token Cost Savings"
        description="Interactive estimate of monthly and annual savings from semantic caching, small-language-model routing and token-budget controls."
        dateModified={CONTENT_UPDATED}
        datePublished={SITE_PUBLISHED}
      />
      <RoiCalculatorJsonLd />
      <FaqJsonLd faqs={roiFaqs} />
      {children}
    </>
  );
}
