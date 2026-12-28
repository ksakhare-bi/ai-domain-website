"use client";

import { CheckCircle2, RotateCcw } from "lucide-react";
import { useState } from "react";

interface Choice {
  word: string;
  probability: number;
  note: string;
}

interface StepNode {
  choices: Choice[];
}

const STARTING_PROMPT = "When you ask a chatbot a question, it";

const STEPS: StepNode[] = [
  {
    choices: [
      { word: "predicts", probability: 58, note: "Common way to describe writing the answer." },
      { word: "picks", probability: 29, note: "Everyday word for choosing the next piece." },
      { word: "guesses", probability: 13, note: "Highlights probability, not certainty." },
    ],
  },
  {
    choices: [
      { word: "a likely", probability: 64, note: "Models weigh likely next pieces." },
      { word: "the next", probability: 25, note: "Moves forward one piece at a time." },
      { word: "one small", probability: 11, note: "Emphasises token-sized steps." },
    ],
  },
  {
    choices: [
      { word: "piece of text", probability: 55, note: "Matches how tokens work." },
      { word: "word", probability: 32, note: "Simpler wording, though tokens can be smaller." },
      { word: "reply", probability: 13, note: "Replies are actually built piece by piece." },
    ],
  },
  {
    choices: [
      { word: "and repeats.", probability: 61, note: "Each piece joins the context before the next pick." },
      { word: "without checking facts.", probability: 24, note: "Why confident answers can still be wrong." },
      { word: "from patterns it learned.", probability: 15, note: "Links back to data and training." },
    ],
  },
];

export function NextWordDemo({ compact = false }: { compact?: boolean }) {
  const [chosen, setChosen] = useState<Choice[]>([]);

  const stepIndex = chosen.length;
  const currentStep = STEPS[stepIndex];
  const isComplete = stepIndex >= STEPS.length;

  const builtSentence = [STARTING_PROMPT, ...chosen.map((item) => item.word)].join(" ");

  function handleReset() {
    setChosen([]);
  }

  return (
    <section
      aria-labelledby="next-word-heading"
      className={
        compact
          ? "space-y-4"
          : "rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <h3
            id="next-word-heading"
            className="font-display text-[20px] font-semibold text-[var(--fg)]"
          >
            Live demo: Next-word guesser
          </h3>
          <p className="small-note text-[var(--fg-muted)]">
            Pick one likely next piece at a time while writing the answer.
          </p>
        </div>
        <span className="inline-flex rounded-full border border-[var(--highlight-border)] bg-[var(--highlight)] px-3 py-1 text-[12px] font-bold text-[var(--highlight-text)]">
          Example demo
        </span>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[14px] font-bold text-[var(--fg-muted)]">
            Pick {Math.min(stepIndex + 1, STEPS.length)} of {STEPS.length}
          </span>
          <button
            type="button"
            onClick={handleReset}
            disabled={chosen.length === 0}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-[14px] font-bold text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>

        <p
          aria-live="polite"
          aria-atomic="true"
          className="mt-2 text-[16px] leading-8 text-[var(--fg)] sm:text-[18px]"
        >
          <span>{STARTING_PROMPT}</span>
          {chosen.map((item, idx) => (
            <span key={`${idx}-${item.word}`} className="token-block ml-1.5 px-2 py-0.5 text-[15px]">
              {item.word}
            </span>
          ))}
          {!isComplete && (
            <span
              aria-hidden="true"
              className="ml-1.5 inline-flex items-center rounded-md border border-dashed border-[var(--primary)] px-2.5 py-0.5 text-[14px] font-bold text-[var(--primary)]"
            >
              next?
            </span>
          )}
        </p>
      </div>

      {isComplete ? (
        <div className="space-y-4 rounded-xl border border-[var(--success-border)] bg-[var(--success-soft)] p-5">
          <p className="inline-flex items-center gap-2 text-[14px] font-bold text-[var(--success)]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Finished sentence</span>
          </p>
          <p className="text-[16px] font-bold text-[var(--fg)]">“{builtSentence}”</p>
          <p className="small-note text-[var(--fg-muted)]">
            Picking likely pieces makes smooth text, yet it does not verify facts. That is why
            checking still matters.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--primary-solid)] px-5 text-[14px] font-bold text-[var(--primary-on-solid)] transition-colors hover:bg-[var(--primary-solid-hover)]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try another path
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {currentStep.choices.map((choice) => (
            <button
              key={choice.word}
              type="button"
              onClick={() => setChosen((prev) => [...prev, choice])}
              className="min-h-14 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-left transition-colors hover:border-[var(--primary)]"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[16px] font-bold text-[var(--fg)]">
                  {choice.word}
                </span>
                <span className="text-[14px] font-bold text-[var(--primary)]">
                  {choice.probability}%
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--primary-solid)]"
                  style={{ width: `${choice.probability}%` }}
                />
              </div>
              <p className="small-note mt-2 text-[var(--fg-muted)]">{choice.note}</p>
            </button>
          ))}
          <p className="small-note text-[var(--fg-muted)]">
            Sample probabilities are prepared for this demo. No live AI service is used.
          </p>
        </div>
      )}
    </section>
  );
}
