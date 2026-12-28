"use client";

import {
  ArrowRight,
  ExternalLink,
  RotateCcw,
  Square,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { SparkleIcon } from "@/components/LogoMark";
import qaData from "@/content/qa.json";

interface SourceItem {
  label: string;
  href: string;
  external: boolean;
}

interface CandidateWord {
  word: string;
  probability: number;
}

interface QAEntry {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  tokens: string[];
  nextWordPreview: {
    prompt: string;
    candidates: CandidateWord[];
  };
  sources: SourceItem[];
  related: string[];
}

type AnswerStatus = "idle" | "loading" | "streaming" | "stopped" | "complete" | "unsupported";

const entries: QAEntry[] = qaData.answers;

function findBestEntry(rawQuery: string): QAEntry | null {
  const normalized = rawQuery.trim().toLowerCase().replace(/[?.!,]+$/g, "");
  if (!normalized) return null;

  const exact = entries.find(
    (entry) => entry.question.toLowerCase().replace(/[?.!,]+$/g, "") === normalized
  );
  if (exact) return exact;

  let best: { entry: QAEntry; score: number } | null = null;
  for (const entry of entries) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length;
      }
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { entry, score };
    }
  }
  return best ? best.entry : null;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function HeroFlourish() {
  return (
    <svg
      viewBox="0 0 120 28"
      aria-hidden="true"
      className="h-7 w-28 text-white/90 dark:text-[var(--primary)]/50"
      fill="none"
    >
      <path
        d="M6 14C24 14 34 6 48 6C54 6 58 10 60 14C62 10 66 6 72 6C86 6 96 14 114 14"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M60 4C61.5 9.2 63.8 11.5 69 13C63.8 14.5 61.5 16.8 60 22C58.5 16.8 56.2 14.5 51 13C56.2 11.5 58.5 9.2 60 4Z"
        fill="currentColor"
      />
      <circle cx="38" cy="14" r="2" fill="currentColor" />
      <circle cx="82" cy="14" r="2" fill="currentColor" />
    </svg>
  );
}

export function AskAIHome() {
  const [input, setInput] = useState("");
  const [activeQuery, setActiveQuery] = useState<string | null>(null);
  const [activeEntry, setActiveEntry] = useState<QAEntry | null>(null);
  const [status, setStatus] = useState<AnswerStatus>("idle");
  const [visibleWords, setVisibleWords] = useState<number>(0);
  const [showHow, setShowHow] = useState(false);
  const [showMobileSticky, setShowMobileSticky] = useState(false);

  const inputId = useId();
  const stickyInputId = useId();
  const heroBoxRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);

  function clearTimers() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    const target = heroBoxRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowMobileSticky(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  function runQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    clearTimers();
    setInput(trimmed);
    setActiveQuery(trimmed);
    setShowHow(false);

    const match = findBestEntry(trimmed);
    if (!match) {
      setActiveEntry(null);
      setVisibleWords(0);
      setStatus("unsupported");
      return;
    }

    const words = match.answer.split(" ");
    setActiveEntry(match);

    if (prefersReducedMotion()) {
      setVisibleWords(words.length);
      setStatus("complete");
      return;
    }

    setVisibleWords(0);
    setStatus("loading");

    timerRef.current = window.setTimeout(() => {
      setStatus("streaming");
      let count = 1;
      setVisibleWords(count);

      intervalRef.current = window.setInterval(() => {
        count += 1;
        if (count >= words.length) {
          setVisibleWords(words.length);
          setStatus("complete");
          clearTimers();
        } else {
          setVisibleWords(count);
        }
      }, 42);
    }, 260);
  }

  function handleStop() {
    clearTimers();
    setStatus("stopped");
  }

  function handleShowFull() {
    if (!activeEntry) return;
    clearTimers();
    setVisibleWords(activeEntry.answer.split(" ").length);
    setStatus("complete");
  }

  function handleReset() {
    clearTimers();
    setInput("");
    setActiveQuery(null);
    setActiveEntry(null);
    setVisibleWords(0);
    setShowHow(false);
    setStatus("idle");
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    runQuestion(input);
  }

  const displayedAnswer = activeEntry
    ? activeEntry.answer.split(" ").slice(0, visibleWords).join(" ")
    : "";

  return (
    <>
      <section
        aria-labelledby="ask-heading"
        className="hero-wash w-full px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8"
      >
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <HeroFlourish />

          {/* Sarvam-inspired indigo eyebrow flanked by hairlines */}
          <div className="mt-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[var(--primary-deep)]/25 sm:w-12"
            />
            <span className="text-[14px] font-normal tracking-[0.025em] text-[var(--primary-deep)] sm:text-[16px]">
              Understand AI in about 10 minutes
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[var(--primary-deep)]/25 sm:w-12"
            />
          </div>

          <h1 id="ask-heading" className="hero-heading mt-5 max-w-[16ch]">
            What do you want to know about AI?
          </h1>

          <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.75] text-[var(--fg-secondary)] sm:text-[20px]">
            AI, explained so anyone can get it. Ask a question, watch an example
            answer appear, then reveal how it did that.
          </p>

          <div ref={heroBoxRef} className="mt-9 w-full max-w-[660px]">
            <form
              onSubmit={handleSubmit}
              aria-label="Ask a question about AI"
              className="flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 pl-5 transition-colors focus-within:border-[var(--primary-bright)] focus-within:ring-2 focus-within:ring-[var(--primary-bright)]/20"
            >
              <label htmlFor={inputId} className="sr-only">
                Ask a question about AI
              </label>
              <input
                id={inputId}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask a question..."
                autoComplete="off"
                className="min-h-11 min-w-0 flex-1 bg-transparent pr-2 text-[16px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="btn-pill-hero shrink-0 px-6 text-[16px] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Ask
              </button>
            </form>

            <div
              aria-label="Suggested questions"
              className="mt-5 flex flex-wrap justify-center gap-2.5"
            >
              {qaData.primarySuggestions.map((suggestion) => {
                const isSelected = activeQuery === suggestion;
                return (
                  <button
                    key={suggestion}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => runQuestion(suggestion)}
                    className={`min-h-11 rounded-full border px-4 text-[14px] font-medium transition-colors ${
                      isSelected
                        ? "border-[var(--primary-border)] bg-[var(--primary-soft)] text-[var(--primary)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:border-[var(--primary-border)] hover:text-[var(--primary)]"
                    }`}
                  >
                    {suggestion}
                  </button>
                );
              })}
            </div>
          </div>

          {status !== "idle" && (
            <div
              aria-live="polite"
              className="showcase-glow mt-10 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-left sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--highlight-border)] bg-[var(--highlight-solid)] px-3 py-1 text-[13px] font-medium text-[var(--highlight-text)]">
                  <SparkleIcon className="h-3 w-3" />
                  <span>Example answer</span>
                </span>

                <div className="flex items-center gap-2">
                  {status === "streaming" && (
                    <button
                      type="button"
                      onClick={handleStop}
                      className="btn-pill-light px-4 text-[14px]"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Stop</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[14px] font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </div>
              </div>

              {activeQuery && (
                <p className="mt-4 font-display text-[22px] font-normal text-[var(--fg)]">
                  “{activeQuery}”
                </p>
              )}

              {status === "unsupported" ? (
                <div className="mt-4 space-y-4">
                  <p className="text-[16px] leading-7 text-[var(--fg-secondary)]">
                    {qaData.unsupportedMessage}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {entries.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => runQuestion(entry.question)}
                        className="btn-pill-light px-4 text-[14px]"
                      >
                        {entry.question}
                      </button>
                    ))}
                  </div>
                </div>
              ) : status === "loading" ? (
                <p className="mt-4 text-[16px] text-[var(--fg-muted)]">
                  Writing the answer…
                </p>
              ) : (
                <>
                  <p className="mt-4 text-[16px] leading-[1.8] text-[var(--fg-secondary)] sm:text-[18px]">
                    {displayedAnswer}
                    {status === "streaming" && (
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block h-5 w-1.5 rounded-sm bg-[var(--primary-bright)] align-middle"
                      />
                    )}
                  </p>

                  {status === "stopped" && (
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-[14px] text-[var(--fg-muted)]">
                      <span>Stopped.</span>
                      <button
                        type="button"
                        onClick={handleShowFull}
                        className="btn-pill-light px-4 text-[14px] text-[var(--primary)]"
                      >
                        Show full answer
                      </button>
                    </div>
                  )}

                  {activeEntry && (status === "complete" || status === "stopped") && (
                    <div className="mt-6 space-y-6 border-t border-[var(--border)] pt-6">
                      <div>
                        <button
                          type="button"
                          aria-expanded={showHow}
                          aria-controls="how-it-did-that-panel"
                          onClick={() => setShowHow((open) => !open)}
                          className="btn-pill-dark px-5 text-[14px]"
                        >
                          <SparkleIcon className="h-3.5 w-3.5 text-[var(--highlight-solid)]" />
                          <span>
                            {showHow
                              ? "Hide how it did that"
                              : "Show me how it did that"}
                          </span>
                        </button>

                        {showHow && (
                          <div
                            id="how-it-did-that-panel"
                            className="mt-4 space-y-5 rounded-xl border border-[var(--primary-border)] bg-[var(--primary-soft)] p-5"
                          >
                            <div className="space-y-2">
                              <p className="text-[14px] font-medium text-[var(--fg)]">
                                1. Split your question into pieces (tokens)
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {activeEntry.tokens.map((tok, i) => (
                                  <span
                                    key={`${tok}-${i}`}
                                    className="token-block px-2.5 py-1 font-mono text-[13px]"
                                  >
                                    {tok.trim() || "␣"}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-2">
                              <p className="text-[14px] font-medium text-[var(--fg)]">
                                2. Pick likely next words while writing the answer
                              </p>
                              <p className="small-note text-[var(--fg-muted)]">
                                Prepared sample probabilities for: “
                                {activeEntry.nextWordPreview.prompt} …”
                              </p>
                              <div className="space-y-2 pt-1">
                                {activeEntry.nextWordPreview.candidates.map((cand) => (
                                  <div key={cand.word} className="space-y-1">
                                    <div className="flex justify-between text-[13px]">
                                      <span className="font-mono font-medium text-[var(--fg)]">
                                        {cand.word}
                                      </span>
                                      <span className="font-medium text-[var(--primary)]">
                                        {cand.probability}%
                                      </span>
                                    </div>
                                    <div
                                      aria-hidden="true"
                                      className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]"
                                    >
                                      <div
                                        className="h-full rounded-full bg-[var(--primary-bright)]"
                                        style={{ width: `${cand.probability}%` }}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <Link
                              href="/how-it-works"
                              className="inline-flex min-h-11 items-center gap-1.5 text-[14px] font-medium text-[var(--primary)] underline underline-offset-4"
                            >
                              Try the full token and next-word demos
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <p className="eyebrow">Sources</p>
                        <ol className="space-y-1.5 text-[14px]">
                          {activeEntry.sources.map((src, idx) => (
                            <li key={src.href} className="flex items-start gap-2">
                              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-[var(--primary-border)] bg-[var(--primary-soft)] px-1.5 font-mono text-[12px] text-[var(--primary-bright)]">
                                {idx + 1}
                              </span>
                              {src.external ? (
                                <a
                                  href={src.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[var(--primary)] underline decoration-[var(--primary-border)] underline-offset-2 hover:decoration-[var(--primary)]"
                                >
                                  <span>{src.label}</span>
                                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                </a>
                              ) : (
                                <Link
                                  href={src.href}
                                  className="text-[var(--primary)] underline decoration-[var(--primary-border)] underline-offset-2 hover:decoration-[var(--primary)]"
                                >
                                  {src.label}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="space-y-2">
                        <p className="eyebrow">Ask next</p>
                        <div className="flex flex-wrap gap-2">
                          {activeEntry.related.map((rel) => (
                            <button
                              key={rel}
                              type="button"
                              onClick={() => runQuestion(rel)}
                              className="btn-pill-light px-4 text-[14px]"
                            >
                              {rel}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          <nav
            aria-label="Start here path"
            className="mt-8 flex flex-wrap items-center justify-center gap-2 text-[14px] text-[var(--fg-muted)]"
          >
            <span>Start here:</span>
            <Link
              href="/story"
              className="inline-flex min-h-11 items-center px-1.5 font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
            >
              Story
            </Link>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href="/how-it-works"
              className="inline-flex min-h-11 items-center px-1.5 font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
            >
              How it works
            </Link>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href="/capabilities"
              className="inline-flex min-h-11 items-center px-1.5 font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
            >
              Limits
            </Link>
          </nav>

          <p className="small-note mt-1 text-[var(--fg-muted)]">
            Answers in this demo are prepared in advance so you can explore right away.
          </p>
        </div>
      </section>

      {showMobileSticky && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--surface-glass)] p-3 backdrop-blur-md md:hidden">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              runQuestion(input);
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? "auto" : "smooth",
              });
            }}
            className="mx-auto flex max-w-lg items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1 pl-4"
          >
            <label htmlFor={stickyInputId} className="sr-only">
              Ask a question about AI
            </label>
            <input
              id={stickyInputId}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question..."
              autoComplete="off"
              className="min-h-11 min-w-0 flex-1 bg-transparent text-[16px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="btn-pill-hero shrink-0 px-5 text-[14px] disabled:opacity-45"
            >
              Ask
            </button>
          </form>
        </div>
      )}
    </>
  );
}
