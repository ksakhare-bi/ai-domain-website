"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { getDictionary } from "@/lib/i18n";

const checklistItems = getDictionary().capabilities.ownerChecklist;

export function OwnerChecklist() {
  const [checked, setChecked] = useState<boolean[]>(
    () => checklistItems.map(() => false)
  );

  const completedCount = checked.filter(Boolean).length;

  function toggleItem(idx: number) {
    setChecked((prev) => prev.map((value, i) => (i === idx ? !value : value)));
  }

  return (
    <section
      aria-labelledby="owner-checklist-heading"
      className="sarvam-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="eyebrow">For business owners</p>
          <h2 id="owner-checklist-heading" className="section-heading">
            Business owner checklist
          </h2>
          <p className="small-note reading-col text-[var(--fg-muted)]">
            A quick check based on the cautions above before using AI in real work.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setChecked(checklistItems.map(() => false))}
          disabled={completedCount === 0}
          className="btn-pill-light px-4 text-[14px] disabled:opacity-45"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>

      <p className="mt-4 font-mono text-[13px] text-[var(--success)]" aria-live="polite">
        {completedCount} of {checklistItems.length} checked
      </p>

      <ul className="mt-4 space-y-2">
        {checklistItems.map((item, idx) => {
          const inputId = `owner-check-${idx}`;
          return (
            <li key={item}>
              <label
                htmlFor={inputId}
                className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  checked[idx]
                    ? "border-[var(--success-border)] bg-[var(--success-soft)]"
                    : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--primary-border)]"
                }`}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checked[idx]}
                  onChange={() => toggleItem(idx)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#4c7a22]"
                />
                <span className="text-[16px] leading-6 text-[var(--fg)]">{item}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
