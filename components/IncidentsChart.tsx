"use client";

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

export function IncidentsChart() {
  const incidents = statsData.responsible.incidents;

  return (
    <figure className="sarvam-card p-6 sm:p-8">
      <figcaption className="space-y-1.5">
        <p className="eyebrow">AI Index figure</p>
        <h2 className="section-heading">Documented AI incidents in a year</h2>
        <p className="reading-col text-[16px] text-[var(--fg-muted)]">
          {statsData.responsible.description}
        </p>
      </figcaption>

      <div
        className="mt-6 h-64 w-full"
        role="img"
        aria-label="Bar chart showing documented AI incidents rose from 233 in the earlier year to 362 in the following year."
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={incidents} margin={{ top: 28, right: 20, left: -8, bottom: 8 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="period"
              tick={{ fill: "var(--fg-muted)", fontSize: 13 }}
              axisLine={{ stroke: "var(--border)" }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 400]}
              ticks={[0, 100, 200, 300, 400]}
              tick={{ fill: "var(--fg-muted)", fontSize: 13 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "var(--surface-subtle)" }}
              separator=": "
              formatter={(value) => [String(value), "Incidents"]}
              contentStyle={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                color: "var(--fg)",
                fontSize: "14px",
              }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={112} isAnimationActive={false}>
              {incidents.map((entry, idx) => (
                <Cell
                  key={entry.period}
                  fill={idx === 1 ? "var(--caution)" : "var(--chart-muted)"}
                />
              ))}
              <LabelList
                dataKey="count"
                position="top"
                style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="small-note mt-3 text-[var(--fg-muted)]">
        Source:{" "}
        <a
          href={statsData.responsible.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--primary)] underline decoration-[var(--primary-border)] underline-offset-2 hover:decoration-[var(--primary)]"
        >
          {statsData.responsible.sourceLabel}
        </a>
        .
      </p>
    </figure>
  );
}
