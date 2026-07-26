"use client";

import React, { useState } from "react";

interface BarData {
  label: string;
  portfolio: number;
  benchmark: number;
}

const data: BarData[] = [
  { label: "1M",   portfolio: 1.52,  benchmark: 1.34 },
  { label: "3M",   portfolio: 4.34,  benchmark: 3.87 },
  { label: "6M",   portfolio: 9.42,  benchmark: 7.10 },
  { label: "YTD",  portfolio: 8.45,  benchmark: 6.20 },
  { label: "1Y",   portfolio: 14.25, benchmark: 9.90 },
  { label: "3Y",   portfolio: 9.80,  benchmark: 7.50 },
  { label: "ALL",  portfolio: 26.77, benchmark: 16.77 },
];

export function ReturnComparisonBars() {
  const [hovered, setHovered] = useState<number | null>(null);

  const maxVal = Math.max(...data.flatMap((d) => [d.portfolio, d.benchmark]));

  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-foreground">Portfolio vs Benchmark</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Side-by-side return comparison against S&P 500
        </p>
      </div>

      <div className="space-y-4">
        {data.map((d, i) => {
          const isHov = hovered === i;
          const portPct = (d.portfolio / maxVal) * 100;
          const benchPct = (d.benchmark / maxVal) * 100;
          const alpha = d.portfolio - d.benchmark;

          return (
            <div
              key={d.label}
              className={`rounded-xl p-3 transition-colors duration-150 cursor-default ${
                isHov ? "bg-accent/40" : "hover:bg-accent/20"
              }`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Label row */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-foreground">{d.label}</span>
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-bold text-emerald-500">+{d.portfolio.toFixed(2)}%</span>
                  <span className="text-slate-400">+{d.benchmark.toFixed(2)}%</span>
                  <span className={`font-semibold px-1.5 py-0.5 rounded text-[10px] ${
                    alpha >= 0 ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                  }`}>
                    α {alpha >= 0 ? "+" : ""}{alpha.toFixed(2)}%
                  </span>
                </div>
              </div>

              {/* Portfolio bar */}
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] w-16 text-right text-muted-foreground shrink-0">Portfolio</span>
                <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${portPct}%` }}
                  />
                </div>
              </div>

              {/* Benchmark bar */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] w-16 text-right text-muted-foreground shrink-0">S&P 500</span>
                <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-400 rounded-full transition-all duration-500"
                    style={{ width: `${benchPct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mt-4 pt-4 border-t border-border text-xs font-semibold">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-foreground">Portfolio</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-slate-400" />
          <span className="text-muted-foreground">S&P 500</span>
        </div>
        <div className="flex items-center gap-1.5 ml-auto">
          <div className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500/40" />
          <span className="text-emerald-500">Alpha (outperformance)</span>
        </div>
      </div>
    </div>
  );
}
