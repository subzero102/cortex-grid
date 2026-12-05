import type { Metadata } from "next";
import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ValueProposition } from "@/components/home/ValueProposition";
import { ServiceGrid } from "@/components/home/ServiceGrid";
import { AiAuditBanner } from "@/components/home/AiAuditBanner";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { QuickConsultationSection } from "@/components/home/QuickConsultationSection";
import { WebPageJsonLd } from "@/components/seo/JsonLd";
import { CONTENT_UPDATED, SITE_PUBLISHED } from "@/lib/siteConfig";

export const metadata: Metadata = {
  alternates: { canonical: "/" }
};

export default function HomePage() {
  return (
    <main>
      <WebPageJsonLd
        path="/"
        name="Cortex Grid Consulting FZ-LLC — Enterprise IT & Cost-Effective AI Operations"
        description="Enterprise IT consulting, multi-cloud FinOps, sovereign RAG and 24/7 managed IT for mid-market and enterprise organizations."
        dateModified={CONTENT_UPDATED}
        datePublished={SITE_PUBLISHED}
      />
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Value Proposition (4 Pillars) */}
      <ValueProposition />

      {/* 3. Service Grid (6 Core Practices) */}
      <ServiceGrid />

      {/* 4. Specialized AI Audit CTA Banner */}
      <AiAuditBanner />

      {/* 5. Enterprise Testimonials & Case Studies */}
      <TestimonialsSection />

      {/* 6. Quick Consultation Booking Section */}
      <QuickConsultationSection />
    </main>
  );
}
