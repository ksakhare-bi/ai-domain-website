"use client";

import { RotateCcw } from "lucide-react";
import { useId, useMemo, useState } from "react";

type TokenKind = "word" | "piece" | "punctuation" | "number";

interface Token {
  id: number;
  text: string;
  kind: TokenKind;
}

const DEFAULT_SENTENCE = "unbelievable";

const SAMPLE_SENTENCES = [
  "unbelievable",
  "AI explains ideas in simple pieces!",
  "Transformers power modern chatbots.",
];

const KNOWN_SPLITS: Record<string, string[]> = {
  unbelievable: ["un", "believ", "able"],
  transformers: ["Transform", "ers"],
  automate: ["auto", "mate"],
  automation: ["auto", "mation"],
  repeating: ["repeat", "ing"],
  learning: ["learn", "ing"],
  explains: ["explain", "s"],
  chatbots: ["chat", "bots"],
};

const PREFIXES = ["un", "re", "pre", "dis"];
const SUFFIXES = ["ation", "ment", "ness", "able", "ible", "ing", "ers", "ies", "ed", "ly", "es", "s"];

function splitIntoSimulatedTokens(input: string): Token[] {
  const rawParts = input.match(/[A-Za-z]+|\d+|[^\sA-Za-z\d]/g) ?? [];
  const tokens: Token[] = [];
  let nextId = 0;

  for (const part of rawParts) {
    if (/^\d+$/.test(part)) {
      tokens.push({ id: nextId++, text: part, kind: "number" });
      continue;
    }

    if (/^[^\sA-Za-z\d]$/.test(part)) {
      tokens.push({ id: nextId++, text: part, kind: "punctuation" });
      continue;
    }

    const lower = part.toLowerCase();
    if (KNOWN_SPLITS[lower]) {
      for (const piece of KNOWN_SPLITS[lower]) {
        tokens.push({ id: nextId++, text: piece, kind: "piece" });
      }
      continue;
    }

    if (part.length >= 8) {
      let rest = part;
      const matchedPrefix = PREFIXES.find(
        (prefix) => lower.startsWith(prefix) && part.length - prefix.length >= 4
      );
      if (matchedPrefix) {
        tokens.push({
          id: nextId++,
          text: rest.slice(0, matchedPrefix.length),
          kind: "piece",
        });
        rest = rest.slice(matchedPrefix.length);
      }

      const restLower = rest.toLowerCase();
      const matchedSuffix = SUFFIXES.find(
        (suffix) => restLower.endsWith(suffix) && rest.length - suffix.length >= 3
      );
      if (matchedSuffix) {
        tokens.push({
          id: nextId++,
          text: rest.slice(0, rest.length - matchedSuffix.length),
          kind: "piece",
        });
        tokens.push({
          id: nextId++,
          text: rest.slice(rest.length - matchedSuffix.length),
          kind: "piece",
        });
        continue;
      }

      if (matchedPrefix) {
        tokens.push({ id: nextId++, text: rest, kind: "piece" });
        continue;
      }

      const mid = Math.ceil(part.length / 2);
      tokens.push({ id: nextId++, text: part.slice(0, mid), kind: "piece" });
      tokens.push({ id: nextId++, text: part.slice(mid), kind: "piece" });
      continue;
    }

    tokens.push({ id: nextId++, text: part, kind: "word" });
  }

  return tokens;
}

export function TokenDemo({ compact = false }: { compact?: boolean }) {
  const [text, setText] = useState(DEFAULT_SENTENCE);
  const inputId = useId();
  const helperId = useId();

  const tokens = useMemo(() => splitIntoSimulatedTokens(text), [text]);

  return (
    <section
      aria-labelledby={`token-demo-heading-${inputId}`}
      className={
        compact
          ? "space-y-4"
          : "rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <h3
            id={`token-demo-heading-${inputId}`}
            className="font-display text-[20px] font-semibold text-[var(--fg)]"
          >
            Live demo: Token splitter
          </h3>
          <p className="small-note text-[var(--fg-muted)]">
            Type a word or sentence to see it broken into token pieces.
          </p>
        </div>
        <span className="inline-flex rounded-full border border-[var(--highlight-border)] bg-[var(--highlight)] px-3 py-1 text-[12px] font-bold text-[var(--highlight-text)]">
          Example demo
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={inputId} className="text-[14px] font-bold text-[var(--fg)]">
            Type a sentence
          </label>
          <button
            type="button"
            onClick={() => setText(DEFAULT_SENTENCE)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-[14px] font-bold text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>

        <input
          id={inputId}
          type="text"
          aria-describedby={helperId}
          maxLength={180}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Type a sentence..."
          className="min-h-12 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-[16px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
        />

        <div className="flex flex-wrap gap-2">
          {SAMPLE_SENTENCES.map((sample) => {
            const active = text === sample;
            return (
              <button
                key={sample}
                type="button"
                aria-pressed={active}
                onClick={() => setText(sample)}
                className={`min-h-11 rounded-full border px-3.5 text-[14px] font-bold transition-colors ${
                  active
                    ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--primary)]"
                }`}
              >
                {sample}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
        <p
          className="mb-3 text-[14px] font-bold text-[var(--fg)]"
          aria-live="polite"
          aria-atomic="true"
        >
          {tokens.length} {tokens.length === 1 ? "token" : "tokens"}
        </p>

        {tokens.length === 0 ? (
          <p className="py-3 text-[14px] text-[var(--fg-muted)]">
            Type any word or sentence above to split it into pieces.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2" aria-label="Token pieces">
            {tokens.map((token, idx) => (
              <li
                key={token.id}
                className={
                  token.kind === "punctuation"
                    ? "inline-flex items-baseline gap-1.5 rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[15px] text-[var(--fg)]"
                    : "token-block items-baseline gap-1.5 px-3 py-1.5 font-mono text-[15px]"
                }
              >
                <span>{token.text}</span>
                <span className="font-sans text-[11px] font-normal opacity-75">
                  {idx + 1}
                </span>
              </li>
            ))}
          </ul>
        )}

        <p id={helperId} className="small-note mt-4 text-[var(--fg-muted)]">
          Simplified splitter running right in your browser.
        </p>
      </div>
    </section>
  );
}
