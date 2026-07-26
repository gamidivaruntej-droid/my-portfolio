"use client";

import React, { useState } from "react";

interface MonthReturn {
  year: number;
  month: string;
  monthIdx: number;
  portfolio: number;
  benchmark: number;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const rawData: MonthReturn[] = [
  // 2025
  { year: 2025, month: "Jun", monthIdx: 5, portfolio: 2.74, benchmark: 1.82 },
  { year: 2025, month: "Jul", monthIdx: 6, portfolio: 2.74, benchmark: 1.73 },
  { year: 2025, month: "Aug", monthIdx: 7, portfolio: -1.38, benchmark: -0.80 },
  { year: 2025, month: "Sep", monthIdx: 8, portfolio: 2.71, benchmark: 1.61 },
  { year: 2025, month: "Oct", monthIdx: 9, portfolio: 1.95, benchmark: 1.38 },
  { year: 2025, month: "Nov", monthIdx: 10, portfolio: 3.35, benchmark: 2.02 },
  { year: 2025, month: "Dec", monthIdx: 11, portfolio: 4.17, benchmark: 2.39 },
  // 2026
  { year: 2026, month: "Jan", monthIdx: 0, portfolio: -1.33, benchmark: -0.93 },
  { year: 2026, month: "Feb", monthIdx: 1, portfolio: 2.88, benchmark: 2.08 },
  { year: 2026, month: "Mar", monthIdx: 2, portfolio: 3.77, benchmark: 3.05 },
  { year: 2026, month: "Apr", monthIdx: 3, portfolio: -1.10, benchmark: -1.17 },
  { year: 2026, month: "May", monthIdx: 4, portfolio: 4.95, benchmark: 3.00 },
  { year: 2026, month: "Jun", monthIdx: 5, portfolio: 1.52, benchmark: 1.34 },
];

function getColor(val: number): string {
  if (val > 4) return "bg-emerald-500 text-white";
  if (val > 2) return "bg-emerald-400/80 text-white";
  if (val > 0.5) return "bg-emerald-300/70 text-emerald-900 dark:text-emerald-100";
  if (val > -0.5) return "bg-muted text-muted-foreground";
  if (val > -2) return "bg-rose-300/70 text-rose-900 dark:text-rose-100";
  if (val > -4) return "bg-rose-400/80 text-white";
  return "bg-rose-500 text-white";
}

const years = [...new Set(rawData.map((d) => d.year))].sort();

export function MonthlyReturnsHeatmap() {
  const [hovered, setHovered] = useState<MonthReturn | null>(null);

  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-foreground">Monthly Returns</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Month-by-month portfolio performance vs benchmark
        </p>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Month headers */}
          <div className="grid grid-cols-13 gap-1.5 mb-1.5">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider" />
            {MONTHS.map((m) => (
              <div key={m} className="text-[10px] font-bold text-muted-foreground text-center uppercase tracking-wider">
                {m}
              </div>
            ))}
          </div>

          {/* Rows per year */}
          {years.map((year) => (
            <div key={year} className="grid grid-cols-13 gap-1.5 mb-1.5">
              {/* Year label */}
              <div className="text-xs font-bold text-muted-foreground flex items-center">
                {year}
              </div>
              {/* Cells */}
              {MONTHS.map((_, mIdx) => {
                const cell = rawData.find((d) => d.year === year && d.monthIdx === mIdx);
                if (!cell) {
                  return (
                    <div key={mIdx} className="h-12 rounded-lg bg-muted/30 border border-border/30" />
                  );
                }
                return (
                  <div
                    key={mIdx}
                    className={`h-12 rounded-lg flex items-center justify-center text-[11px] font-bold cursor-default transition-all duration-200 border border-white/10 hover:scale-105 hover:shadow-md ${getColor(cell.portfolio)}`}
                    onMouseEnter={() => setHovered(cell)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {cell.portfolio > 0 ? "+" : ""}{cell.portfolio.toFixed(1)}%
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Color scale legend */}
      <div className="flex items-center gap-3 mt-5 flex-wrap">
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Returns:</span>
        {[
          { label: "<−4%", cls: "bg-rose-500" },
          { label: "−2%", cls: "bg-rose-400/80" },
          { label: "0%", cls: "bg-muted" },
          { label: "+2%", cls: "bg-emerald-300/70" },
          { label: "+4%", cls: "bg-emerald-400/80" },
          { label: ">+4%", cls: "bg-emerald-500" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <div className={`w-4 h-4 rounded ${item.cls}`} />
            <span className="text-[10px] text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Hover detail */}
      {hovered && (
        <div className="mt-4 p-3 rounded-xl bg-accent/40 border border-border text-xs flex items-center justify-between">
          <span className="font-bold text-foreground">
            {hovered.month} {hovered.year}
          </span>
          <div className="flex gap-6">
            <span>
              Portfolio:{" "}
              <span className={`font-bold ${hovered.portfolio >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                {hovered.portfolio > 0 ? "+" : ""}{hovered.portfolio.toFixed(2)}%
              </span>
            </span>
            <span>
              S&P 500:{" "}
              <span className="font-semibold text-slate-400">
                {hovered.benchmark > 0 ? "+" : ""}{hovered.benchmark.toFixed(2)}%
              </span>
            </span>
            <span>
              Alpha:{" "}
              <span className="font-bold text-blue-500">
                {(hovered.portfolio - hovered.benchmark) > 0 ? "+" : ""}
                {(hovered.portfolio - hovered.benchmark).toFixed(2)}%
              </span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
