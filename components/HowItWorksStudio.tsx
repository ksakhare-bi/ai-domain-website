"use client";

import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { useState } from "react";
import { StepIllustration } from "@/components/HowItWorksIllustrations";
import { NextWordDemo } from "@/components/NextWordDemo";
import { TokenDemo } from "@/components/TokenDemo";
import { getDictionary } from "@/lib/i18n";

const steps = getDictionary().howItWorksSteps;

const DATA_BUCKETS = [
  { id: "text", label: "Text examples", detail: "Articles, emails, guides and notes." },
  { id: "images", label: "Labelled pictures", detail: "Photos paired with plain descriptions." },
  { id: "audio", label: "Speech recordings", detail: "Spoken clips paired with transcripts." },
];

const TRAINING_ROUNDS = [
  { round: 1, phase: "Guess", text: "First try guesses far off the target because settings start rough." },
  { round: 2, phase: "Check the error", text: "Compare the guess against the right example to measure the gap." },
  { round: 3, phase: "Adjust", text: "Nudge internal settings slightly so the next guess lands closer." },
];

function DataStepDemo() {
  const [selected, setSelected] = useState<string[]>(["text"]);

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[18px] font-medium text-[var(--fg)]">
          Choose training examples
        </h3>
        <span className="inline-flex rounded-full border border-[var(--highlight-border)] bg-[var(--highlight-solid)] px-3 py-0.5 text-[12px] font-medium text-[var(--highlight-text)]">
          Example demo
        </span>
      </div>
      <div className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        {DATA_BUCKETS.map((bucket) => {
          const active = selected.includes(bucket.id);
          return (
            <button
              key={bucket.id}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(bucket.id)}
              className={`flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                active ? "bg-[var(--primary-soft)]" : "hover:bg-[var(--surface-subtle)]"
              }`}
            >
              <div>
                <span className="block text-[15px] font-medium text-[var(--fg)]">
                  {bucket.label}
                </span>
                <span className="block text-[13px] text-[var(--fg-muted)]">
                  {bucket.detail}
                </span>
              </div>
              <span
                className={`shrink-0 rounded-full px-3 py-1 text-[12px] font-medium ${
                  active
                    ? "bg-[var(--primary-solid)] text-[var(--primary-on-solid)]"
                    : "bg-[var(--surface-subtle)] text-[var(--fg-muted)]"
                }`}
              >
                {active ? "Included" : "Add"}
              </span>
            </button>
          );
        })}
      </div>
      <p className="small-note font-medium text-[var(--fg-muted)]" aria-live="polite">
        {selected.length === 0
          ? "No examples selected—AI needs examples to learn from."
          : `${selected.length} of ${DATA_BUCKETS.length} example types feeding into the model.`}
      </p>
    </div>
  );
}

function TrainingStepDemo() {
  const [tries, setTries] = useState(0);
  const currentPhase = TRAINING_ROUNDS[tries % TRAINING_ROUNDS.length];
  const distanceLeft = Math.max(8, 84 - tries * 14);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[18px] font-medium text-[var(--fg)]">Practice cycle</h3>
        <span className="inline-flex rounded-full border border-[var(--highlight-border)] bg-[var(--highlight-solid)] px-3 py-0.5 text-[12px] font-medium text-[var(--highlight-text)]">
          Example demo
        </span>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
          <span className="text-[var(--fg)]">
            Phase: <span className="token-block px-2 py-0.5">{currentPhase.phase}</span>
          </span>
          <span className="font-mono text-[13px] font-medium text-[var(--primary)]">
            Simulated error: {distanceLeft}%
          </span>
        </div>
        <div
          aria-hidden="true"
          className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]"
        >
          <div
            className="h-full rounded-full bg-[var(--primary-bright)] transition-all duration-300"
            style={{ width: `${100 - distanceLeft}%` }}
          />
        </div>
        <p className="small-note mt-3 text-[var(--fg-muted)]">{currentPhase.text}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTries((prev) => prev + 1)}
          className="btn-pill-dark px-5 text-[14px]"
        >
          Next practice step
        </button>
        <button
          type="button"
          onClick={() => setTries(0)}
          disabled={tries === 0}
          className="btn-pill-light px-4 text-[14px] disabled:opacity-45"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}

function CheckingStepDemo() {
  const [choice, setChoice] = useState<"accept" | "check" | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[18px] font-medium text-[var(--fg)]">
          Should you trust it blindly?
        </h3>
        <span className="inline-flex rounded-full border border-[var(--highlight-border)] bg-[var(--highlight-solid)] px-3 py-0.5 text-[12px] font-medium text-[var(--highlight-text)]">
          Example demo
        </span>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
          Example reply
        </p>
        <p className="mt-2 text-[16px] leading-7 text-[var(--fg)]">
          “An important fact for your business report sounds completely certain—with no
          source link.”
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setChoice("accept")}
          aria-pressed={choice === "accept"}
          className="btn-pill-light px-4 text-[14px]"
        >
          Use it right away
        </button>
        <button
          type="button"
          onClick={() => setChoice("check")}
          aria-pressed={choice === "check"}
          className="btn-pill-dark px-4 text-[14px]"
        >
          Check a trusted source
        </button>
      </div>

      {choice && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border p-4 text-[14px] leading-6 ${
            choice === "check"
              ? "border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--fg)]"
              : "border-[var(--caution-border)] bg-[var(--caution-soft)] text-[var(--fg)]"
          }`}
        >
          <p className="inline-flex items-center gap-2 font-medium">
            {choice === "check" ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                <span>Good call — always verify</span>
              </>
            ) : (
              <>
                <AlertTriangle className="h-4 w-4 text-[var(--caution)]" aria-hidden="true" />
                <span>Be careful — could be a confident but wrong answer</span>
              </>
            )}
          </p>
          <p className="mt-1 text-[var(--fg-secondary)]">
            Answers can sound smooth and confident and still be wrong. Checking a trusted
            original source catches mistakes before they matter.
          </p>
        </div>
      )}
    </div>
  );
}

export function HowItWorksStudio() {
  const [stepIndex, setStepIndex] = useState(0);
  const activeStep = steps[stepIndex] ?? steps[0];

  const canGoBack = stepIndex > 0;
  const canGoNext = stepIndex < steps.length - 1;

  function renderDemo() {
    switch (activeStep.id) {
      case "data":
        return (
          <div className="space-y-6">
            <StepIllustration stepId={activeStep.id} alt={activeStep.imageAlt} />
            <DataStepDemo />
          </div>
        );
      case "training":
        return (
          <div className="space-y-6">
            <StepIllustration stepId={activeStep.id} alt={activeStep.imageAlt} />
            <TrainingStepDemo />
          </div>
        );
      case "tokens":
        return <TokenDemo compact />;
      case "prediction":
        return <NextWordDemo compact />;
      case "checking":
      default:
        return (
          <div className="space-y-6">
            <StepIllustration stepId={activeStep.id} alt={activeStep.imageAlt} />
            <CheckingStepDemo />
          </div>
        );
    }
  }

  return (
    <section
      aria-label="Interactive five-step learning workspace"
      className="showcase-glow overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
    >
      {/* Unified full-width segmented tab bar (Sarvam Product Showcase pattern) */}
      <nav
        aria-label="Learning progress steps"
        className="grid grid-cols-5 border-b border-[var(--border)] bg-[var(--surface-subtle)] p-1.5"
      >
        {steps.map((step, idx) => {
          const isCurrent = idx === stepIndex;
          const isDone = idx < stepIndex;
          return (
            <button
              key={step.id}
              type="button"
              aria-current={isCurrent ? "step" : undefined}
              onClick={() => setStepIndex(idx)}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 py-2 text-[14px] font-medium transition-all ${
                isCurrent
                  ? "border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] shadow-xs"
                  : isDone
                    ? "text-[var(--success)] hover:bg-[var(--surface)]/60"
                    : "text-[var(--fg-muted)] hover:bg-[var(--surface)]/60 hover:text-[var(--fg)]"
              }`}
            >
              <span className="font-mono text-[12px]">
                {isDone ? "✓" : `0${step.step}`}
              </span>
              <span className="hidden truncate sm:inline">{step.title}</span>
            </button>
          );
        })}
      </nav>

      {/* Split workspace inside unified frame */}
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
        <article className="flex h-full flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--primary)]">
              Step 0{activeStep.step} / 0{steps.length}
            </p>
            <h2 className="section-heading">{activeStep.title}</h2>
            <p className="text-[17px] leading-7 text-[var(--fg)]">
              {activeStep.summary}
            </p>
            <p className="border-l-2 border-[var(--highlight-border)] pl-4 text-[15px] leading-7 text-[var(--fg-muted)]">
              <strong className="font-medium text-[var(--fg)]">Analogy:</strong>{" "}
              {activeStep.analogy}
            </p>
            <div className="rounded-xl bg-[var(--primary-soft)] px-4 py-3.5 text-[14px] leading-6">
              <strong className="font-medium text-[var(--fg)]">
                {activeStep.term}:
              </strong>{" "}
              <span className="text-[var(--fg-secondary)]">
                {activeStep.termExplanation}
              </span>
            </div>
          </div>

          <div className="hidden items-center justify-between gap-3 border-t border-[var(--border)] pt-6 lg:flex">
            <button
              type="button"
              disabled={!canGoBack}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className="btn-pill-light px-5 text-[14px] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="button"
              disabled={!canGoNext}
              onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
              className="btn-pill-dark px-5 text-[14px] disabled:opacity-40"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5 sm:p-6">
          {renderDemo()}
        </div>

        <div className="flex items-center justify-between gap-3 lg:hidden">
          <button
            type="button"
            disabled={!canGoBack}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="btn-pill-light flex-1 px-5 text-[14px] disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>
          <button
            type="button"
            disabled={!canGoNext}
            onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
            className="btn-pill-dark flex-1 px-5 text-[14px] disabled:opacity-40"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
