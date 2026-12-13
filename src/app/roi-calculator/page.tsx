"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calculator,
  TrendingDown,
  ArrowRight,
  Sliders,
  CheckCircle2
} from "lucide-react";
import { ROI_WORKED_EXAMPLE, roiFaqs } from "./faqs";

export default function RoiCalculatorPage() {
  // Input parameters
  const [teamSize, setTeamSize] = useState<number>(50);
  const [queriesPerUserDay, setQueriesPerUserDay] = useState<number>(20);
  const [avgTokensPerQuery, setAvgTokensPerQuery] = useState<number>(2000);
  const [cacheHitRate, setCacheHitRate] = useState<number>(45); // percentage
  const [slmRoutingRatio, setSlmRoutingRatio] = useState<number>(55); // percentage routed to cheaper SLM

  // Economics constants (blended rates per 1,000,000 tokens)
  const frontierModelCostPerM = 15.0; // e.g. GPT-4o / Claude 3.5 Sonnet
  const slmModelCostPerM = 0.5; // e.g. Llama 3 8B / Mistral or fine-tuned self-hosted
  const semanticCacheCostPerM = 0.05; // vector retrieval cost

  // Monthly requests calculation (assuming 22 business days)
  const monthlyTotalQueries = teamSize * queriesPerUserDay * 22;
  const monthlyTotalTokens = (monthlyTotalQueries * avgTokensPerQuery);
  const monthlyTokensInMillions = monthlyTotalTokens / 1_000_000;

  // Unoptimized cost (100% of tokens hit frontier models with no caching)
  const unoptimizedCostMonthly = monthlyTokensInMillions * frontierModelCostPerM;

  // Optimized cost with Cortex Grid:
  // 1. Cached queries (cost is near zero)
  const cachedFraction = cacheHitRate / 100;
  const nonCachedFraction = 1 - cachedFraction;
  const nonCachedTokensM = monthlyTokensInMillions * nonCachedFraction;

  // 2. Of non-cached, slmRoutingRatio goes to SLMs, rest to frontier
  const slmFraction = slmRoutingRatio / 100;
  const frontierFraction = 1 - slmFraction;

  const slmTokensM = nonCachedTokensM * slmFraction;
  const frontierTokensM = nonCachedTokensM * frontierFraction;

  const cacheMonthlyCost = (monthlyTokensInMillions * cachedFraction) * semanticCacheCostPerM;
  const slmMonthlyCost = slmTokensM * slmModelCostPerM;
  const frontierMonthlyCost = frontierTokensM * frontierModelCostPerM;

  const optimizedCostMonthly = cacheMonthlyCost + slmMonthlyCost + frontierMonthlyCost;
  const monthlySavings = Math.max(0, unoptimizedCostMonthly - optimizedCostMonthly);
  const annualSavings = monthlySavings * 12;
  const percentageSavings = unoptimizedCostMonthly > 0
    ? Math.round((monthlySavings / unoptimizedCostMonthly) * 100)
    : 0;

  return (
    <main className="pt-24 pb-20 bg-[#FAF8F5]">
      {/* Hero Header */}
      <section className="py-16 bg-[#FAF8F5] border-b border-[#E5DFD5] relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4ECE4] border border-[#E8D8CC] text-xs font-semibold text-[#C75D3C] mb-6 shadow-2xs">
            <Calculator className="w-3.5 h-3.5 text-[#D97757]" />
            <span>Interactive FinOps Forecasting Tool</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#141413] tracking-tight">
            AI Operations & Token Cost ROI Calculator
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#5E5D59] max-w-2xl mx-auto leading-relaxed">
            Estimate how much your enterprise can save on recurring OpenAI / Anthropic / Bedrock API invoices using semantic caching and model right-sizing.
          </p>
        </div>
      </section>

      {/* Main Calculator Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Sliders & Controls */}
            <div className="lg:col-span-7 rounded-3xl p-6 sm:p-10 border border-[#E5DFD5] bg-white shadow-xs space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5DFD5]">
                <h2 className="text-xl font-bold text-[#141413] flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-[#D97757]" />
                  Your Organization&apos;s Usage Parameters
                </h2>
                <span className="text-xs text-[#73716B] font-mono">
                  {(monthlyTotalQueries).toLocaleString()} queries/mo
                </span>
              </div>

              {/* Slider 1: Team Size */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="team-size" className="font-semibold text-[#141413]">
                    Active AI Users / Employees
                  </label>
                  <span className="font-mono text-[#141413] font-bold px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E5DFD5]">
                    {teamSize} users
                  </span>
                </div>
                <input
                  id="team-size"
                  type="range"
                  min="5"
                  max="1000"
                  step="5"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5DFD5] rounded-lg appearance-none cursor-pointer accent-[#D97757]"
                />
                <div className="flex justify-between text-[11px] text-[#73716B]">
                  <span>5 users</span>
                  <span>250</span>
                  <span>500</span>
                  <span>1,000+ users</span>
                </div>
              </div>

              {/* Slider 2: Daily Queries Per User */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="queries-per-user" className="font-semibold text-[#141413]">
                    Daily AI Queries Per Employee
                  </label>
                  <span className="font-mono text-[#141413] font-bold px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E5DFD5]">
                    {queriesPerUserDay} requests/day
                  </span>
                </div>
                <input
                  id="queries-per-user"
                  type="range"
                  min="2"
                  max="100"
                  step="1"
                  value={queriesPerUserDay}
                  onChange={(e) => setQueriesPerUserDay(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5DFD5] rounded-lg appearance-none cursor-pointer accent-[#D97757]"
                />
                <div className="flex justify-between text-[11px] text-[#73716B]">
                  <span>2 (Occasional)</span>
                  <span>20 (Standard Workflow)</span>
                  <span>100 (Power Users / Support)</span>
                </div>
              </div>

              {/* Slider 3: Average Tokens Per Prompt + Completion */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="tokens-per-query" className="font-semibold text-[#141413]">
                    Average Tokens Per Query (Prompt + Output + RAG context)
                  </label>
                  <span className="font-mono text-[#141413] font-bold px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E5DFD5]">
                    {avgTokensPerQuery.toLocaleString()} tokens
                  </span>
                </div>
                <input
                  id="tokens-per-query"
                  type="range"
                  min="500"
                  max="12000"
                  step="250"
                  value={avgTokensPerQuery}
                  onChange={(e) => setAvgTokensPerQuery(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5DFD5] rounded-lg appearance-none cursor-pointer accent-[#D97757]"
                />
                <div className="flex justify-between text-[11px] text-[#73716B]">
                  <span>500 (Short QA)</span>
                  <span>4,000 (RAG Documents)</span>
                  <span>12,000 (Long Docs & Code)</span>
                </div>
              </div>

              {/* Slider 4: Semantic Caching Hit Rate */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="cache-hit-rate" className="font-semibold text-[#141413]">
                    Target Semantic Cache Hit Ratio
                  </label>
                  <span className="font-mono text-emerald-700 font-bold px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200">
                    {cacheHitRate}%
                  </span>
                </div>
                <input
                  id="cache-hit-rate"
                  type="range"
                  min="20"
                  max="80"
                  step="5"
                  value={cacheHitRate}
                  onChange={(e) => setCacheHitRate(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5DFD5] rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <p className="text-[11px] text-[#73716B]">
                  Identifies semantically identical questions from employees and serves instant sub-millisecond cached answers.
                </p>
              </div>

              {/* Slider 5: SLM Routing Ratio */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="slm-routing-ratio" className="font-semibold text-[#141413]">
                    Queries Routed to Small Language Models (SLMs)
                  </label>
                  <span className="font-mono text-[#D97757] font-bold px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E5DFD5]">
                    {slmRoutingRatio}%
                  </span>
                </div>
                <input
                  id="slm-routing-ratio"
                  type="range"
                  min="10"
                  max="80"
                  step="5"
                  value={slmRoutingRatio}
                  onChange={(e) => setSlmRoutingRatio(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5DFD5] rounded-lg appearance-none cursor-pointer accent-[#D97757]"
                />
                <p className="text-[11px] text-[#73716B]">
                  Routable classification, extraction, and formatting tasks sent to Llama 3 / Mistral at 95% lower cost.
                </p>
              </div>
            </div>

            {/* Right Column: Projected Savings Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl p-8 sm:p-10 border border-[#E2D4C3] bg-gradient-to-br from-[#F5EFE6] via-[#FAF7F2] to-[#F0E6D8] shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#D97757]/10 rounded-full blur-2xl pointer-events-none" />

                <span className="text-xs font-bold uppercase tracking-widest text-[#C75D3C] block mb-2">
                  Projected Financial Impact
                </span>

                <div className="mb-6">
                  <span className="text-xs text-[#73716B] block">
                    Estimated Annual Savings
                  </span>
                  <div className="text-4xl sm:text-5xl font-black text-[#141413] tracking-tight font-mono">
                    ${Math.round(annualSavings).toLocaleString()}
                  </div>
                  <span className="text-xs text-emerald-700 font-semibold inline-flex items-center gap-1 mt-1">
                    <TrendingDown className="w-3.5 h-3.5 text-emerald-600" />
                    {percentageSavings}% Overall Spend Reduction
                  </span>
                </div>

                {/* Comparison Breakdown */}
                <div className="space-y-3 pt-4 border-t border-[#E5DFD5] text-xs">
                  <div className="flex justify-between items-center p-3 rounded-xl bg-white border border-[#E5DFD5]">
                    <span className="text-[#73716B]">Current Unoptimized Monthly Spend:</span>
                    <span className="font-mono font-bold text-red-600 text-sm">
                      ${Math.round(unoptimizedCostMonthly).toLocaleString()} /mo
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-3 rounded-xl bg-white border border-[#E5DFD5]">
                    <span className="text-[#73716B]">Optimized with Cortex Grid Architecture:</span>
                    <span className="font-mono font-bold text-emerald-700 text-sm">
                      ${Math.round(optimizedCostMonthly).toLocaleString()} /mo
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-3 rounded-xl bg-[#F4ECE4] border border-[#E8D8CC]">
                    <span className="text-[#141413] font-semibold">Net Monthly Operational Savings:</span>
                    <span className="font-mono font-bold text-[#C75D3C] text-sm">
                      +${Math.round(monthlySavings).toLocaleString()} /mo
                    </span>
                  </div>
                </div>

                {/* Proof Notes */}
                <div className="pt-6 space-y-2 text-[11px] text-[#73716B]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D97757]" />
                    <span>Based on standard enterprise LLM pricing benchmarks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D97757]" />
                    <span>Includes vector store indexing & caching overhead</span>
                  </div>
                </div>

                <div className="pt-6">
                  <Link
                    href={`/contact?service=ai-operations`}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-sm bg-[#141413] hover:bg-[#2C2B28] text-white shadow-md transition-all text-center"
                  >
                    <span>Claim Your 48-Hour AI Efficiency Audit</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology + worked example + FAQ: static, indexable copy under the tool. */}
      <section className="pb-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-3xl border border-[#E5DFD5] bg-white p-6 sm:p-10 shadow-2xs">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
              How this AI cost estimate is calculated
            </h2>
            <div className="mt-4 space-y-4 text-sm sm:text-base text-[#5E5D59] leading-relaxed">
              <p>
                The calculator models the recurring inference bill of an internal AI assistant
                and then applies two levers that do not change answer quality: semantic caching
                and small-language-model routing. Every figure is derived from the six inputs on
                this page — users, queries per user per day, tokens per query, cache hit ratio,
                SLM routing share and 22 billable days per month.
              </p>
              <p>
                Monthly tokens are users × queries per day × tokens per query × 22. The
                unoptimized baseline prices all of those tokens at the blended frontier rate of
                $15 per million. Cached traffic pays only the vector-retrieval cost of about
                $0.05 per million. Of the remaining non-cached traffic, the share you route to a
                small language model is priced at $0.50 per million — a blended self-hosted GPU
                and retrieval cost — and the rest stays on the frontier model.
              </p>
              <p>
                The result is a ceiling on addressable savings, not a quote. It excludes
                engineering effort to build the cache and routing layer, re-embedding when source
                documents change, evaluation tooling, and any dedicated-throughput or
                data-residency premium. Use it to judge whether a programme is worth scoping, then
                measure your real hit ratio from production logs.
              </p>
            </div>

            <h3 className="mt-8 text-lg font-bold text-[#141413]">Worked example</h3>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <table className="w-full text-sm border border-[#E5DFD5] rounded-xl overflow-hidden">
                <caption className="sr-only">Inputs used in the worked example</caption>
                <tbody className="divide-y divide-[#E5DFD5]">
                  {ROI_WORKED_EXAMPLE.inputs.map(([label, value]) => (
                    <tr key={label}>
                      <th
                        scope="row"
                        className="text-left font-medium text-[#5E5D59] p-3 bg-[#FAF8F5]"
                      >
                        {label}
                      </th>
                      <td className="p-3 text-right font-mono text-[#141413]">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <table className="w-full text-sm border border-[#E5DFD5] rounded-xl overflow-hidden">
                <caption className="sr-only">
                  Estimated monthly outcome for the worked example
                </caption>
                <tbody className="divide-y divide-[#E5DFD5]">
                  <tr>
                    <th
                      scope="row"
                      className="text-left font-medium text-[#5E5D59] p-3 bg-[#FAF8F5]"
                    >
                      Tokens served from cache
                    </th>
                    <td className="p-3 text-right font-mono text-[#141413]">
                      {ROI_WORKED_EXAMPLE.cachedTokens}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="text-left font-medium text-[#5E5D59] p-3 bg-[#FAF8F5]"
                    >
                      Tokens routed to SLM
                    </th>
                    <td className="p-3 text-right font-mono text-[#141413]">
                      {ROI_WORKED_EXAMPLE.slmTokens}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="text-left font-medium text-[#5E5D59] p-3 bg-[#FAF8F5]"
                    >
                      Tokens left on frontier
                    </th>
                    <td className="p-3 text-right font-mono text-[#141413]">
                      {ROI_WORKED_EXAMPLE.frontierTokens}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="text-left font-medium text-[#5E5D59] p-3 bg-[#FAF8F5]"
                    >
                      Unoptimized cost
                    </th>
                    <td className="p-3 text-right font-mono text-[#141413]">
                      {ROI_WORKED_EXAMPLE.unoptimized}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="text-left font-medium text-[#5E5D59] p-3 bg-[#FAF8F5]"
                    >
                      Optimized cost
                    </th>
                    <td className="p-3 text-right font-mono text-emerald-700">
                      {ROI_WORKED_EXAMPLE.optimized}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="text-left font-semibold text-[#141413] p-3 bg-[#F4ECE4]"
                    >
                      Monthly saving
                    </th>
                    <td className="p-3 text-right font-mono font-bold text-[#C75D3C]">
                      {ROI_WORKED_EXAMPLE.savings}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="text-left font-semibold text-[#141413] p-3 bg-[#F4ECE4]"
                    >
                      Annual saving
                    </th>
                    <td className="p-3 text-right font-mono font-bold text-[#C75D3C]">
                      {ROI_WORKED_EXAMPLE.annual}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
              AI cost calculation questions
            </h2>
            <div className="mt-6 divide-y divide-[#E5DFD5] rounded-2xl border border-[#E5DFD5] bg-white">
              {roiFaqs.map((faq) => (
                <details key={faq.question} className="group p-6">
                  <summary className="cursor-pointer list-none text-base font-semibold text-[#141413] flex items-start justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-[#D97757] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-[#5E5D59] leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
