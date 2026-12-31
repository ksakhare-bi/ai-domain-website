import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { PageHeroBand } from "@/components/PageHeroBand";
import { SarvamBannerArt } from "@/components/SarvamBannerArt";
import trendsData from "@/content/trends.json";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Trends (December 2026): Five Key Shifts",
  description:
    "Catch up on five current AI trends as of December 2026: AI agents, frequent model releases, smaller cheaper models, open-weight AI, and multimodal systems.",
  path: "/trends",
  type: "article",
});

export default function TrendsPage() {
  return (
    <div>
      <BreadcrumbJsonLd name="Trends" path="/trends" />
      <PageHeroBand
        eyebrow={`Snapshot · ${trendsData.asOf}`}
        title="Trends"
        description={`What is happening now? A dated editorial brief as of ${trendsData.asOf}.`}
        tint="saffron"
      >
        <SarvamBannerArt
          variant="trends"
          compact
          alt="Delicate pastel orbital ellipses and spheres representing AI agents, new releases, smaller models and multimodal systems."
          caption="Agents, frequent new releases, smaller models, open-weight sharing and multimodal AI."
        />
      </PageHeroBand>

      {/* Open editorial feature ledger — hairline rules, NO stacked boxy cards */}
      <div className="mx-auto max-w-5xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <section aria-labelledby="trends-list-heading">
          <h2 id="trends-list-heading" className="sr-only">
            Current AI trends
          </h2>

          <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {trendsData.items.map((item, idx) => (
              <li
                key={item.id}
                className="grid gap-6 py-10 md:grid-cols-[0.9fr_1.3fr] md:gap-12"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                    <span className="text-[var(--primary)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{trendsData.asOf}</span>
                  </div>
                  <h3 className="font-display text-[24px] font-medium leading-[1.24] tracking-[-0.015em] text-[var(--fg)] sm:text-[28px]">
                    {item.title}
                  </h3>
                  <p className="inline-flex rounded-full bg-[var(--surface-subtle)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--fg-muted)]">
                    {item.term}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-[17px] leading-[1.7] text-[var(--fg-secondary)]">
                    {item.summary}
                  </p>
                  <p className="border-l-2 border-[var(--primary-border)] pl-4 text-[14px] leading-6 text-[var(--fg-muted)]">
                    {item.termExplanation}
                  </p>

                  {item.sources.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.sources.map((source) => (
                        <a
                          key={source.url}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-medium text-[var(--primary)] transition-colors hover:border-[var(--primary-border)] hover:bg-[var(--primary-soft)]"
                        >
                          <span>{source.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
