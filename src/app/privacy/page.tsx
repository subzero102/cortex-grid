import { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { WebPageJsonLd } from "@/components/seo/JsonLd";
import { LEGAL_UPDATED, LEGAL_UPDATED_LABEL, SITE_PUBLISHED } from "@/lib/siteConfig";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy & Data Sovereignty",
  description:
    "Cortex Grid Consulting FZ-LLC's enterprise privacy policy, data sovereignty pledge, zero third-party AI training retention, and compliance with GDPR and CCPA.",
  path: "/privacy",
  modified: LEGAL_UPDATED
});

export default function PrivacyPage() {
  return (
    <main className="pt-24 pb-20 bg-[#FAF8F5]">
      <WebPageJsonLd
        path="/privacy"
        name="Privacy Policy & Data Sovereignty"
        description="How Cortex Grid Consulting FZ-LLC handles client data, telemetry and communications, including its AI data-sovereignty pledge and GDPR/CCPA alignment."
        dateModified={LEGAL_UPDATED}
        datePublished={SITE_PUBLISHED}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4ECE4] border border-[#E8D8CC] text-xs font-semibold text-[#C75D3C] mb-6 shadow-2xs">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D97757]" />
          <span>Enterprise Data Sovereignty Pledge</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#141413] mb-4">
          Privacy Policy & Data Governance
        </h1>
        <p className="text-xs text-[#73716B] mb-8">
          Last Updated: <time dateTime={LEGAL_UPDATED}>{LEGAL_UPDATED_LABEL}</time> •
          Cortex Grid Consulting FZ-LLC • License No. 47038066
        </p>

        <div className="space-y-8 text-sm text-[#5E5D59] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141413]">1. Executive Overview</h2>
            <p>
              At Cortex Grid Consulting FZ-LLC (&quot;Cortex Grid&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), we operate at the highest standards of data security, confidentiality, and data sovereignty. This Privacy Policy outlines how we handle client data, telemetry, and communications across our website, audits, and enterprise consulting engagements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141413]">2. Our AI Data Sovereignty Pledge</h2>
            <p>
              We firmly uphold that <strong className="text-[#141413]">no client code, proprietary business documentation, customer records, prompts, or API payloads are ever used to train public or foundational artificial intelligence models</strong>.
            </p>
            <p>
              When architecting generative AI workflows, we strictly enforce:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#5E5D59]">
              <li>Enterprise zero-data-retention (ZDR) agreements with vetted providers (e.g., Azure OpenAI Service, AWS Bedrock).</li>
              <li>Customer-managed private VPC deployments for self-hosted inference clusters (vLLM, Ollama, TensorRT-LLM).</li>
              <li>Automated PII and PHI sanitization layers prior to vector embedding generation.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141413]">3. Information Collected via Website Inquiries</h2>
            <p>
              When you submit a consultation request or schedule an AI Efficiency Audit, we collect:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#5E5D59]">
              <li>Full Name, Corporate Email Address, Direct Phone Number, and Organization Name.</li>
              <li>Selected Practice Area and Project Objectives/Description.</li>
              <li>Technical telemetry and error logs necessary to ensure website performance and prevent spam abuse.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141413]">4. Non-Disclosure & Confidentiality</h2>
            <p>
              All technical evaluations, cloud infrastructure blueprints, and log reviews are conducted under mutual Non-Disclosure Agreements (NDA). We do not monetize, rent, or distribute any prospective or existing client information to third-party marketing entities.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141413]">5. Compliance & Regulatory Alignment</h2>
            <p>
              Our data management practices conform to the EU General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141413]">6. Inquiries & Data Privacy Officer</h2>
            <p>
              To request a copy of your records, initiate data deletion, or discuss our security posture, please contact our Data Protection Office at:
            </p>
            <p className="text-[#141413] font-mono font-semibold">
              alliances@cortexgridconsulting.com
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
