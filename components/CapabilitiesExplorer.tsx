"use client";

import { AlertTriangle, CheckCircle2, RotateCcw } from "lucide-react";
import { useState } from "react";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary();
const { goodAt, beCarefulWith, industries, gameItems } = dict.capabilities;

interface LedgerItem {
  id: string;
  field: string;
  fieldLabel: string;
  kind: "good" | "careful";
  text: string;
}

const allItems: LedgerItem[] = [
  ...goodAt.map((text, idx) => ({
    id: `gen-good-${idx}`,
    field: "general",
    fieldLabel: "General",
    kind: "good" as const,
    text,
  })),
  ...beCarefulWith.map((text, idx) => ({
    id: `gen-careful-${idx}`,
    field: "general",
    fieldLabel: "General",
    kind: "careful" as const,
    text,
  })),
  ...industries.flatMap((industry) => [
    {
      id: `${industry.id}-good`,
      field: industry.id,
      fieldLabel: industry.name,
      kind: "good" as const,
      text: industry.useCase,
    },
    {
      id: `${industry.id}-careful`,
      field: industry.id,
      fieldLabel: industry.name,
      kind: "careful" as const,
      text: industry.watchOut,
    },
  ]),
];

const filterOptions = [
  { id: "all", label: "All fields" },
  { id: "general", label: "General" },
  ...industries.map((item) => ({ id: item.id, label: item.name })),
];

export function CapabilitiesFilterCards() {
  const [selectedField, setSelectedField] = useState("all");

  const visibleGood = allItems.filter(
    (item) =>
      item.kind === "good" &&
      (selectedField === "all" || item.field === selectedField)
  );
  const visibleCareful = allItems.filter(
    (item) =>
      item.kind === "careful" &&
      (selectedField === "all" || item.field === selectedField)
  );

  return (
    <section aria-labelledby="filter-cards-heading" className="space-y-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="eyebrow">Side-by-side ledger</p>
          <h2 id="filter-cards-heading" className="section-heading">
            Filter by field
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter capability items by field"
          className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-1.5"
        >
          {filterOptions.map((option) => {
            const active = option.id === selectedField;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedField(option.id)}
                className={`min-h-10 rounded-xl px-3.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--surface)] text-[var(--primary)] shadow-xs"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean open 2-column ledger (no boxy card grid) */}
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="flex items-center justify-between border-b-2 border-[var(--success)] pb-3">
            <h3 className="inline-flex items-center gap-2 text-[17px] font-medium text-[var(--success)]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <span>Good at</span>
            </h3>
            <span className="font-mono text-[12px] text-[var(--fg-muted)]">
              {visibleGood.length}
            </span>
          </div>
          <ul className="divide-y divide-[var(--border)]" aria-live="polite">
            {visibleGood.map((item) => (
              <li key={item.id} className="space-y-1.5 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
                  {item.fieldLabel}
                </span>
                <p className="text-[16px] leading-6 text-[var(--fg)]">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center justify-between border-b-2 border-[var(--caution)] pb-3">
            <h3 className="inline-flex items-center gap-2 text-[17px] font-medium text-[var(--caution)]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              <span>Be careful</span>
            </h3>
            <span className="font-mono text-[12px] text-[var(--fg-muted)]">
              {visibleCareful.length}
            </span>
          </div>
          <ul className="divide-y divide-[var(--border)]" aria-live="polite">
            {visibleCareful.map((item) => (
              <li key={item.id} className="space-y-1.5 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
                  {item.fieldLabel}
                </span>
                <p className="text-[16px] leading-6 text-[var(--fg-secondary)]">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function CanAIDoThisGame() {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState<"good" | "careful" | null>(null);
  const [score, setScore] = useState(0);

  const isDone = index >= gameItems.length;
  const current = gameItems[index];
  const progressPct = Math.round((Math.min(index + (guess ? 1 : 0), gameItems.length) / gameItems.length) * 100);

  function submitGuess(choice: "good" | "careful") {
    if (guess !== null || !current) return;
    setGuess(choice);
    if (choice === current.answer) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    setGuess(null);
    setIndex((prev) => prev + 1);
  }

  function handleRestart() {
    setIndex(0);
    setGuess(null);
    setScore(0);
  }

  return (
    <section
      aria-labelledby="game-heading"
      className="mx-auto max-w-3xl space-y-6 rounded-2xl bg-[var(--surface-subtle)] p-6 sm:p-10"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="eyebrow">Flashcard quiz</p>
          <h2 id="game-heading" className="section-heading">
            “Can AI do this?” game
          </h2>
        </div>
        <span className="font-mono text-[13px] font-medium text-[var(--primary)]">
          Score: {score} / {gameItems.length}
        </span>
      </div>

      {/* Thin progress line */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]"
      >
        <div
          className="h-full rounded-full bg-[var(--primary-bright)] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {isDone ? (
        <div className="space-y-4 rounded-2xl border border-[var(--success-border)] bg-[var(--surface)] p-8 text-center">
          <p className="font-display text-[30px] font-normal text-[var(--fg)]">
            Final score: {score} / {gameItems.length}
          </p>
          <p className="text-[16px] text-[var(--fg-muted)]">
            You completed all {gameItems.length} scenarios.
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="btn-pill-dark px-6 text-[14px]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Play again</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
            Scenario {index + 1} of {gameItems.length}
          </p>

          <p className="font-display text-[22px] font-normal leading-snug text-[var(--fg)] sm:text-[26px]">
            {current.prompt}
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={guess !== null}
              onClick={() => submitGuess("good")}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 text-[15px] font-medium transition-colors ${
                guess === "good"
                  ? "border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)]"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--success-border)] disabled:opacity-60"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Good at</span>
            </button>
            <button
              type="button"
              disabled={guess !== null}
              onClick={() => submitGuess("careful")}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 text-[15px] font-medium transition-colors ${
                guess === "careful"
                  ? "border-[var(--caution-border)] bg-[var(--caution-soft)] text-[var(--caution)]"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--caution-border)] disabled:opacity-60"
              }`}
            >
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Be careful</span>
            </button>
          </div>

          {guess !== null && (
            <div
              role="status"
              aria-live="polite"
              className={`space-y-3 rounded-xl border p-5 ${
                guess === current.answer
                  ? "border-[var(--success-border)] bg-[var(--success-soft)]"
                  : "border-[var(--caution-border)] bg-[var(--caution-soft)]"
              }`}
            >
              <p className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--fg)]">
                {guess === current.answer ? (
                  <CheckCircle2 className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-[var(--caution)]" aria-hidden="true" />
                )}
                <span>
                  {guess === current.answer ? "Right answer — " : "Worth noting — "}
                  {current.answer === "good" ? "Good at" : "Be careful"}
                </span>
              </p>
              <p className="text-[15px] leading-6 text-[var(--fg-secondary)]">
                {current.reason}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="btn-pill-dark px-5 text-[14px]"
              >
                {index === gameItems.length - 1 ? "See final score" : "Next scenario"}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
