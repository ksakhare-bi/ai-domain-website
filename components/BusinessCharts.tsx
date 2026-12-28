"use client";

import { ArrowUpRight, Globe2, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import statsData from "@/content/stats.json";

export function BusinessCharts() {
  const adoption = statsData.business.organisationAdoption;
  const reach = statsData.business.populationReach;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Lavender-indigo pastel header card (Sarvam platform-card pattern) */}
      <figure className="sarvam-card overflow-hidden">
        <div className="relative flex items-center justify-between overflow-hidden border-b border-[var(--border-subtle)] bg-[linear-gradient(125deg,#dfe7ff_0%,#eef2ff_58%,#f8faff_100%)] px-6 py-5 dark:bg-[linear-gradient(125deg,#1d2647_0%,#171e36_100%)]">
          <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-65" />
          <div className="relative flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--primary-border)] bg-[var(--surface)]/85 text-[var(--primary)]">
              <TrendingUp className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--primary-deep)]">
                Adoption
              </p>
              <h3 className="text-[18px] font-medium text-[var(--fg)]">
                Surveyed organisations using AI
              </h3>
            </div>
          </div>
          <span className="relative inline-flex rounded-full border border-[var(--primary-border)] bg-[var(--surface)]/90 px-3 py-1 font-mono text-[12px] font-medium text-[var(--primary)]">
            +10 pts
          </span>
        </div>

        <div className="p-6">
          <p className="small-note text-[var(--fg-muted)]">
            Share of surveyed organisations using AI rose from{" "}
            <strong className="font-medium text-[var(--fg)]">78%</strong> to{" "}
            <strong className="font-medium text-[var(--fg)]">88%</strong>.
          </p>

          <div
            className="mt-5 h-56 w-full"
            role="img"
            aria-label="Bar chart showing surveyed organisations using AI rose from 78 percent in the previous survey to 88 percent in the latest report."
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adoption} margin={{ top: 24, right: 16, left: -12, bottom: 8 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="period"
                  tick={{ fill: "var(--fg-muted)", fontSize: 13 }}
                  axisLine={{ stroke: "var(--border)" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                  tick={{ fill: "var(--fg-muted)", fontSize: 13 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--surface-subtle)" }}
                  separator=": "
                  formatter={(value) => [`${value}%`, "Organisations"]}
                  contentStyle={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    color: "var(--fg)",
                    fontSize: "14px",
                  }}
                />
                <Bar dataKey="percent" radius={[8, 8, 0, 0]} maxBarSize={76} isAnimationActive={false}>
                  {adoption.map((entry, idx) => (
                    <Cell
                      key={entry.period}
                      fill={idx === 1 ? "var(--primary-bright)" : "var(--chart-muted)"}
                    />
                  ))}
                  <LabelList
                    dataKey="percent"
                    position="top"
                    formatter={(value) => `${value}%`}
                    style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
            <span className="small-note text-[var(--fg-muted)]">Source</span>
            <a
              href={statsData.business.adoptionSource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--primary-border)] bg-[var(--primary-soft)] px-3.5 text-[13px] font-medium text-[var(--primary)] transition-colors hover:border-[var(--primary)]"
            >
              <span>{statsData.business.adoptionSource.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </figure>

      {/* Sage-green pastel header card (Sarvam platform-card pattern) */}
      <figure className="sarvam-card overflow-hidden">
        <div className="relative flex items-center justify-between overflow-hidden border-b border-[var(--border-subtle)] bg-[linear-gradient(125deg,#dcefd1_0%,#edf7e7_58%,#f8fbf6_100%)] px-6 py-5 dark:bg-[linear-gradient(125deg,#1d2e19_0%,#152113_100%)]">
          <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-65" />
          <div className="relative flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--success-border)] bg-[var(--surface)]/85 text-[var(--success)]">
              <Globe2 className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--success)]">
                Global reach
              </p>
              <h3 className="text-[18px] font-medium text-[var(--fg)]">
                Generative AI in 3 years
              </h3>
            </div>
          </div>
          <span className="relative inline-flex rounded-full border border-[var(--success-border)] bg-[var(--surface)]/90 px-3 py-1 font-mono text-[12px] font-medium text-[var(--success)]">
            53%
          </span>
        </div>

        <div className="p-6">
          <p className="small-note text-[var(--fg-muted)]">
            {statsData.business.populationReachNote}
          </p>

          <div
            className="mt-5 h-56 w-full"
            role="img"
            aria-label="Bar chart showing generative AI reached 53 percent of the population in three years, with 47 percent not yet reached."
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={reach}
                layout="vertical"
                margin={{ top: 16, right: 48, left: 16, bottom: 8 }}
              >
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                  tick={{ fill: "var(--fg-muted)", fontSize: 13 }}
                  axisLine={{ stroke: "var(--border)" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="group"
                  width={130}
                  tick={{ fill: "var(--fg-muted)", fontSize: 13 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--surface-subtle)" }}
                  separator=": "
                  formatter={(value) => [`${value}%`, "Population"]}
                  contentStyle={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    color: "var(--fg)",
                    fontSize: "14px",
                  }}
                />
                <Bar dataKey="percent" radius={[0, 8, 8, 0]} maxBarSize={42} isAnimationActive={false}>
                  {reach.map((entry, idx) => (
                    <Cell
                      key={entry.group}
                      fill={idx === 0 ? "var(--success)" : "var(--chart-muted)"}
                    />
                  ))}
                  <LabelList
                    dataKey="percent"
                    position="right"
                    formatter={(value) => `${value}%`}
                    style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
            <span className="small-note text-[var(--fg-muted)]">Source</span>
            <a
              href={statsData.business.populationReachSource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--success-border)] bg-[var(--success-soft)] px-3.5 text-[13px] font-medium text-[var(--success)] transition-colors hover:border-[var(--success)]"
            >
              <span>{statsData.business.populationReachSource.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </figure>
    </div>
  );
}
