"use client";

import { CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";
import { IncidentsChart } from "@/components/IncidentsChart";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary();

export function ResponsibleSplit() {
  const [openId, setOpenId] = useState<string>(dict.responsibleTopics[0].id);

  return (
    <div className="space-y-20">
      {/* Split editorial layout: sticky incidents visual left + expandable 7-risk list right */}
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <IncidentsChart />
        </div>

        <section aria-labelledby="risks-heading" className="space-y-5">
          <div className="space-y-1.5">
            <p className="eyebrow">Seven areas to watch</p>
            <h2 id="risks-heading" className="section-heading">
              What can go wrong
            </h2>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {dict.responsibleTopics.map((topic, idx) => {
              const isOpen = openId === topic.id;
              return (
                <div key={topic.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : topic.id)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--primary)]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[12px] text-[var(--primary)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[22px] font-medium text-[var(--fg)]">
                        {topic.title}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[var(--fg-muted)] transition-transform ${
                        isOpen ? "rotate-180 text-[var(--primary)]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-3 pb-6 pl-9">
                      <p className="text-[16px] leading-7 text-[var(--fg-secondary)]">
                        {topic.summary}
                      </p>
                      <p className="rounded-xl bg-[var(--surface-subtle)] px-4 py-3 text-[14px] leading-6 text-[var(--fg-muted)]">
                        <strong className="font-medium text-[var(--fg)]">
                          {topic.term}:
                        </strong>{" "}
                        {topic.termExplanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Horizontal botanical-sage 5-column safety strip */}
      <section
        aria-labelledby="tips-heading"
        className="overflow-hidden rounded-2xl border border-[var(--success-border)] bg-[var(--success-soft)]"
      >
        <div className="border-b border-[var(--success-border)] px-6 py-6 sm:px-8">
          <p className="eyebrow text-[var(--success)]">Everyday checklist</p>
          <h2 id="tips-heading" className="section-heading mt-1">
            Five safety tips for everyday users
          </h2>
        </div>

        <ol className="grid divide-y divide-[var(--success-border)] md:grid-cols-5 md:divide-x md:divide-y-0">
          {dict.safetyTips.map((tip, idx) => (
            <li key={tip} className="flex flex-col justify-between gap-4 p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-medium text-[var(--success)]">
                  0{idx + 1}
                </span>
                <CheckCircle2
                  className="h-4 w-4 text-[var(--success)]"
                  aria-hidden="true"
                />
              </div>
              <p className="text-[14px] leading-6 text-[var(--fg)]">{tip}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
