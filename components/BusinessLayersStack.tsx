"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { getDictionary } from "@/lib/i18n";

const layers = getDictionary().businessLayers;

const LAYER_STYLES = [
  { fill: "#f5f5f5", stroke: "#c7ced9", activeFill: "#ffd97d", activeStroke: "#d8ad4c", activeText: "#1f1f1f" }, // Chips
  { fill: "#eef2ff", stroke: "#c2d1fb", activeFill: "#d2dff9", activeStroke: "#556adc", activeText: "#1f1f1f" }, // Cloud
  { fill: "#f4f0ff", stroke: "#d4c8fb", activeFill: "#556adc", activeStroke: "#212191", activeText: "#ffffff" }, // Models
  { fill: "#f3f9ed", stroke: "#c8e4b0", activeFill: "#c8e4b0", activeStroke: "#4c7a22", activeText: "#1f1f1f" }, // Applications
  { fill: "#fff7f2", stroke: "#fddcce", activeFill: "#fddcce", activeStroke: "#b84a1b", activeText: "#1f1f1f" }, // Services
];

function InteractiveIsometricStack({
  openLayer,
  onSelect,
}: {
  openLayer: string;
  onSelect: (layerName: string) => void;
}) {
  const yPositions = [312, 244, 176, 108, 40];
  const orderedIndices = [4, 3, 2, 1, 0].sort((a, b) => {
    const aSelected = layers[a].layer === openLayer ? 1 : 0;
    const bSelected = layers[b].layer === openLayer ? 1 : 0;
    return aSelected - bSelected;
  });

  return (
    <div className="sarvam-card p-2 sm:p-3">
      <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[linear-gradient(155deg,#fcfcfc_0%,#eef2ff_52%,#fff6ef_100%)] p-4 sm:p-6 dark:bg-[linear-gradient(155deg,#141826_0%,#1c2440_60%,#261e22_100%)]">
        <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-60" />

        <svg
          viewBox="0 0 460 398"
          className="relative mx-auto h-auto w-full max-w-[440px]"
          role="group"
          aria-label="Interactive five-layer stack of the AI industry. Select any layer to explore it."
        >
          {orderedIndices.map((idx) => {
            const row = layers[idx];
            const y = yPositions[idx];
            const style = LAYER_STYLES[idx] ?? LAYER_STYLES[0];
            const isSelected = openLayer === row.layer;
            const lift = isSelected ? -6 : 0;

            return (
              <g
                key={row.layer}
                transform={`translate(0, ${lift})`}
                onClick={() => onSelect(row.layer)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(row.layer);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${row.layer}: ${row.sells}`}
                className="cursor-pointer transition-transform duration-200 focus:outline-none"
              >
                {/* Thin edge thickness */}
                <polygon
                  points={`84,${y + 20} 230,${y + 52} 376,${y + 20} 376,${y + 29} 230,${y + 61} 84,${y + 29}`}
                  fill={isSelected ? style.activeStroke : style.stroke}
                  opacity={isSelected ? 0.38 : 0.45}
                />
                {/* Top translucent slab */}
                <polygon
                  points={`230,${y - 12} 376,${y + 20} 230,${y + 52} 84,${y + 20}`}
                  fill={isSelected ? style.activeFill : style.fill}
                  fillOpacity={isSelected ? 0.96 : 0.88}
                  stroke={isSelected ? style.activeStroke : style.stroke}
                  strokeWidth={isSelected ? 1.8 : 1.2}
                />
                <text
                  x="230"
                  y={y + 25}
                  textAnchor="middle"
                  fill={isSelected ? style.activeText : "#1f1f1f"}
                  fontSize="14"
                  fontWeight={isSelected ? "600" : "500"}
                  style={{ pointerEvents: "none" }}
                >
                  {idx + 1}. {row.layer}
                </text>
                <line
                  x1="376"
                  y1={y + 20}
                  x2="404"
                  y2={y + 20}
                  stroke={isSelected ? style.activeStroke : style.stroke}
                  strokeWidth={isSelected ? 1.8 : 1}
                />
                <circle
                  cx="408"
                  cy={y + 20}
                  r={isSelected ? 4.5 : 3}
                  fill={isSelected ? style.activeStroke : style.stroke}
                />
              </g>
            );
          })}
        </svg>

        <p className="relative mt-2 text-center text-[13px] text-[var(--fg-muted)]">
          Tap any layer in the stack to inspect what it sells and examples.
        </p>
      </div>
    </div>
  );
}

export function BusinessLayersStack() {
  const [openLayer, setOpenLayer] = useState<string>(layers[2].layer);

  return (
    <section aria-labelledby="layers-heading" className="space-y-6">
      <div className="space-y-2">
        <p className="eyebrow">Architecture</p>
        <h2 id="layers-heading" className="section-heading">
          Five stacked industry layers
        </h2>
        <p className="reading-col text-[16px] text-[var(--fg-muted)]">
          Tap any layer in the stack or row in the list to explore what it sells and
          examples of who builds it.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <InteractiveIsometricStack
          openLayer={openLayer}
          onSelect={(layerName) => setOpenLayer(layerName)}
        />

        <ol className="divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          {layers.map((row, idx) => {
            const isOpen = openLayer === row.layer;
            const panelId = `layer-panel-${row.layer.toLowerCase()}`;
            return (
              <li key={row.layer}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenLayer(isOpen ? "" : row.layer)}
                  className={`flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors sm:px-6 ${
                    isOpen ? "bg-[var(--primary-soft)]" : "hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={
                        isOpen
                          ? "token-block h-7 min-w-7 justify-center font-mono text-[13px]"
                          : "inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-[var(--surface-subtle)] font-mono text-[13px] text-[var(--fg-muted)]"
                      }
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <span className="block text-[18px] font-medium text-[var(--fg)]">
                        {row.layer}
                      </span>
                      <span className="block text-[14px] text-[var(--fg-muted)]">
                        {row.sells}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[var(--fg-muted)] transition-transform ${
                      isOpen ? "rotate-180 text-[var(--primary)]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-5 sm:px-6">
                        <p className="text-[16px] leading-7 text-[var(--fg-secondary)]">
                          {row.note}
                        </p>
                        <p className="text-[14px] text-[var(--fg-muted)]">
                          <strong className="font-medium text-[var(--fg)]">Examples:</strong>{" "}
                          {row.examples}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
