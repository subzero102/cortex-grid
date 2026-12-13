import type { FAQItem } from "@/data/servicesData";

export const roiFaqs: FAQItem[] = [
  {
    question: "What does the AI ROI calculator actually model?",
    answer:
      "It models the recurring inference bill for an internal AI assistant: monthly queries multiplied by average tokens per query (prompt, retrieved context and completion), priced at a frontier-model blended rate. It then applies two levers — semantic caching and routing part of the traffic to a smaller model — and reports the monthly and annual difference."
  },
  {
    question: "How is the semantic cache saving calculated?",
    answer:
      "Cached queries avoid the frontier model entirely and pay only the vector-retrieval cost of roughly $0.05 per million tokens. At a 45% hit ratio, 45% of monthly tokens move from $15 per million to $0.05 per million, which is where most of the headline saving comes from."
  },
  {
    question: "What is the cache hit ratio we can realistically expect?",
    answer:
      "Internal assistants typically see 30-60% exact or near-duplicate questions: policy lookups, onboarding questions, ticket triage and repeated document summarisation. The default of 45% sits mid-range; start with a measured baseline from your logs and only model above it once the cache is live and instrumented."
  },
  {
    question: "What is SLM routing and why does it use $0.50 per million tokens?",
    answer:
      "Small language models — self-hosted Llama-class or Mistral-class weights, or a fine-tuned 8B model — handle classification, extraction and short FAQ answers at a fraction of frontier pricing. The $0.50 per million figure represents a blended self-hosted GPU cost plus retrieval overhead, not a vendor list price."
  },
  {
    question: "What is not included in this estimate?",
    answer:
      "It excludes engineering time to build the cache and routing layer, embedding re-indexing when source documents change, observability and evaluation tooling, and any data-residency or dedicated-throughput premium. Treat the output as an order-of-magnitude ceiling for the addressable inference spend, not a quote."
  }
];

export const ROI_WORKED_EXAMPLE = {
  inputs: [
    ["Active AI users", "50"],
    ["Queries per user per day", "20"],
    ["Average tokens per query", "2,000"],
    ["Semantic cache hit ratio", "45%"],
    ["Traffic routed to SLM", "55%"],
    ["Billable days per month", "22"]
  ],
  unoptimized: "$660 / month",
  optimized: "$171 / month",
  cachedTokens: "19.8M",
  slmTokens: "13.31M",
  frontierTokens: "10.89M",
  savings: "$489 / month (74%)",
  annual: "$5,868"
} as const;
