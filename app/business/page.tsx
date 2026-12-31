import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BusinessCharts } from "@/components/BusinessCharts";
import { BusinessLayersStack } from "@/components/BusinessLayersStack";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { SparkleIcon } from "@/components/LogoMark";
import { PageHeroBand } from "@/components/PageHeroBand";
import { SarvamBannerArt } from "@/components/SarvamBannerArt";
import statsData from "@/content/stats.json";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Business of AI: Layers, Investment & Adoption",
  description:
    "Understand who builds AI, who pays, and where value sits across five industry layers, backed by adoption and investment data from Stanford's AI Index 2026.",
  path: "/business",
});

export default function BusinessPage() {
  const { corporateInvestment, agentsAtFullScale, lesson } = statsData.business;

  return (
    <div>
      <BreadcrumbJsonLd name="Business of AI" path="/business" />
      <PageHeroBand
        eyebrow="Industry & value"
        title="Business of AI"
        description="Who builds it, who pays, and where is the value? Explore the five stacked layers of the AI industry and key figures from 2025–26."
        tint="lavender"
      >
        <SarvamBannerArt
          variant="business"
          compact
          alt="Five translucent pastel horizontal planes representing Chips, Cloud, Models, Applications and Services."
          caption="Chips, Cloud, Models, Applications and Services connected in one stack."
        />
      </PageHeroBand>

      <div className="mx-auto max-w-6xl space-y-20 px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <BusinessLayersStack />

        <section aria-labelledby="figures-heading" className="space-y-8">
          <div className="mx-auto max-w-2xl space-y-2 text-center">
            <p className="eyebrow">Stanford AI Index 2026</p>
            <h2 id="figures-heading" className="section-heading">
              Key figures
            </h2>
            <p className="small-note text-[var(--fg-muted)]">{statsData.caveat}</p>
          </div>

          {/* Asymmetric Sarvam-style Bento: Investment (7 cols) + Agents Reality (5 cols) */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="sarvam-card relative flex flex-col justify-between overflow-hidden p-7 sm:p-9 lg:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_100%_0%,rgba(169,186,255,0.28)_0%,transparent_65%),radial-gradient(ellipse_60%_55%_at_0%_100%,rgba(255,190,145,0.16)_0%,transparent_65%)] dark:bg-[radial-gradient(ellipse_75%_65%_at_100%_0%,rgba(85,106,220,0.24)_0%,transparent_65%)]"
              />

              <div className="relative space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex rounded-full border border-[var(--primary-border)] bg-[var(--primary-soft)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--primary)]">
                    Corporate investment · {corporateInvestment.year}
                  </span>
                  <span className="inline-flex rounded-full border border-[var(--success-border)] bg-[var(--success-soft)] px-3 py-1 text-[12px] font-medium text-[var(--success)]">
                    ~130% vs 2024
                  </span>
                </div>

                <p className="font-display text-[36px] font-normal leading-tight tracking-[-0.025em] text-[var(--fg)] sm:text-[44px]">
                  {corporateInvestment.displayValue}
                </p>

                <p className="max-w-md text-[16px] leading-7 text-[var(--fg-secondary)]">
                  {corporateInvestment.changeNote}. Global capital continues concentrating
                  across chips, cloud compute and foundation models.
                </p>
              </div>

              <div className="relative mt-8 flex items-center justify-between border-t border-[var(--border)] pt-4">
                <span className="small-note text-[var(--fg-muted)]">Source</span>
                <a
                  href={corporateInvestment.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--primary-border)] bg-[var(--surface)]/90 px-3.5 text-[13px] font-medium text-[var(--primary)] transition-colors hover:border-[var(--primary)]"
                >
                  <span>{corporateInvestment.sourceLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="sarvam-card relative flex flex-col justify-between overflow-hidden p-7 sm:p-9 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_65%_at_100%_100%,rgba(255,176,120,0.28)_0%,transparent_65%),radial-gradient(ellipse_65%_55%_at_0%_0%,rgba(255,220,185,0.22)_0%,transparent_65%)] dark:bg-[radial-gradient(ellipse_80%_65%_at_100%_100%,rgba(238,121,68,0.2)_0%,transparent_65%)]"
              />
              <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-45" />

              <div className="relative space-y-4">
                <span className="inline-flex rounded-full border border-[var(--caution-border)] bg-[var(--caution-soft)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--caution)]">
                  Reality check
                </span>

                <p className="font-display text-[36px] font-normal leading-tight tracking-[-0.025em] text-[var(--fg)] sm:text-[42px]">
                  {agentsAtFullScale.displayValue}
                </p>

                <p className="text-[16px] leading-7 text-[var(--fg-secondary)]">
                  {agentsAtFullScale.description}
                </p>
              </div>

              <div className="relative mt-8 flex items-center justify-between border-t border-[var(--border)] pt-4">
                <span className="small-note text-[var(--fg-muted)]">Source</span>
                <a
                  href={agentsAtFullScale.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--caution-border)] bg-[var(--surface)]/90 px-3.5 text-[13px] font-medium text-[var(--caution)] transition-colors hover:border-[var(--caution)]"
                >
                  <span>{agentsAtFullScale.sourceLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <BusinessCharts />
        </section>

        {/* Midnight-indigo architectural callout banner (Sarvam signature contrast block) */}
        <aside className="dark-cta-banner grain-overlay relative overflow-hidden rounded-2xl px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <svg
            viewBox="0 0 800 240"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
            fill="none"
          >
            <ellipse cx="400" cy="240" rx="340" ry="180" stroke="#FFFFFF" strokeWidth="1" />
            <ellipse cx="400" cy="240" rx="220" ry="120" stroke="#FFFFFF" strokeWidth="1" />
          </svg>
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-4">
            <SparkleIcon className="h-5 w-5 text-[#ffd97d]" />
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">
              The lesson for visitors
            </p>
            <p className="text-balance font-display text-[24px] font-normal leading-snug text-white sm:text-[30px]">
              {lesson}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
