import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { PageHeroBand } from "@/components/PageHeroBand";
import { SarvamBannerArt } from "@/components/SarvamBannerArt";
import trendsData from "@/content/trends.json";

export const metadata: Metadata = {
  title: "Trends",
  description:
    "What is happening in AI right now? Dated list of five trends as of December 2026 with sources.",
};

export default function TrendsPage() {
  return (
    <div>
      <PageHeroBand
        eyebrow={`Snapshot · ${trendsData.asOf}`}
        title="Trends"
        description={`What is happening now? A dated editorial brief as of ${trendsData.asOf}.`}
        tint="saffron"
      >
        <div className="mb-6 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] text-[var(--fg-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--caution)]" aria-hidden="true" />
            <span className="font-medium text-[var(--fg)]">
              Updated {trendsData.lastUpdated}
            </span>
            <span className="text-[var(--fg-muted)]">— {trendsData.note}</span>
          </div>
        </div>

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
