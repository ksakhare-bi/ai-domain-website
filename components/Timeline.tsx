"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import timelineData from "@/content/timeline.json";

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  summary: string;
  detail: string;
  term: string;
  termExplanation: string;
}

const entries: TimelineEntry[] = timelineData;

export function Timeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = entries[activeIndex] ?? entries[0];
  const progressPct = Math.round(((activeIndex + 1) / entries.length) * 100);

  return (
    <div className="space-y-6">
      {/* Mobile / tablet horizontal year rail */}
      <div
        aria-label="Select a milestone year"
        className="flex gap-2 overflow-x-auto pb-2 lg:hidden"
      >
        {entries.map((entry, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={`min-h-11 shrink-0 rounded-full border px-4 font-mono text-[13px] transition-colors ${
                isActive
                  ? "border-[var(--primary)] bg-[var(--primary-solid)] text-[var(--primary-on-solid)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)]"
              }`}
            >
              {entry.year}
            </button>
          );
        })}
      </div>

      {/* Desktop split editorial year-rail reader */}
      <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:items-start">
        <aside className="hidden lg:block" aria-label="Timeline milestones">
          <div className="sticky top-28 border-l border-[var(--border)] pl-5">
            <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
              <span>Era</span>
              <span>{progressPct}%</span>
            </div>
            <ol className="space-y-1">
              {entries.map((entry, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group flex w-full items-baseline gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                          : "text-[var(--fg-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)]"
                      }`}
                    >
                      <span className="font-mono text-[13px] font-medium shrink-0">
                        {entry.year}
                      </span>
                      <span className="truncate text-[14px] font-normal">
                        {entry.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </aside>

        {/* Wide calm reader stage */}
        <article
          aria-live="polite"
          className="relative flex min-h-[380px] flex-col justify-between overflow-hidden border-y border-[var(--border)] py-8 sm:px-8 sm:py-10 lg:border-y-0 lg:border-l lg:border-[var(--border)]"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--primary-border)] bg-[var(--primary-soft)] px-3.5 py-1 font-mono text-[12px] font-medium text-[var(--primary)]">
                Milestone {activeIndex + 1} of {entries.length}
              </span>
              <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                {current.year}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-display text-[48px] font-normal leading-none tracking-[-0.04em] text-[var(--primary-border)] sm:text-[64px]">
                {current.year}
              </p>
              <h2 className="font-display text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--fg)] sm:text-[32px]">
                {current.title}
              </h2>
              <p className="reading-col text-[18px] leading-[1.65] text-[var(--fg-secondary)]">
                {current.summary}
              </p>
            </div>

            <p className="reading-col border-l-2 border-[var(--highlight-border)] pl-5 text-[16px] leading-[1.75] text-[var(--fg-muted)]">
              {current.detail}
            </p>

            <div className="inline-block max-w-xl rounded-xl bg-[var(--surface-subtle)] px-5 py-4 text-[14px] leading-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
                Key term · {current.term}
              </span>
              <p className="mt-1 text-[var(--fg-secondary)]">
                {current.termExplanation}
              </p>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-6">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="btn-pill-light px-5 text-[14px] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Earlier</span>
            </button>

            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              {entries.map((entry, idx) => (
                <span
                  key={entry.id}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-6 bg-[var(--primary)]"
                      : idx < activeIndex
                        ? "w-2 bg-[var(--primary-border)]"
                        : "w-2 bg-[var(--border)]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              disabled={activeIndex === entries.length - 1}
              onClick={() =>
                setActiveIndex((i) => Math.min(entries.length - 1, i + 1))
              }
              className="btn-pill-dark px-5 text-[14px] disabled:opacity-40"
            >
              <span>Next era</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
