"use client";

import React from "react";

interface StatItem {
  label: string;
  value: string;
  sub?: string;
  color: string;
}

const stats: StatItem[] = [
  { label: "Best Month",     value: "+12.40%", sub: "Nov 2025",      color: "text-emerald-500" },
  { label: "Worst Month",    value: "−1.38%",  sub: "Aug 2025",      color: "text-rose-500" },
  { label: "Positive Months",value: "11/13",   sub: "84.6% win rate",color: "text-blue-500" },
  { label: "Avg Monthly",    value: "+2.39%",  sub: "Per month gain",color: "text-violet-500" },
  { label: "Max Drawdown",   value: "−14.20%", sub: "From peak",     color: "text-amber-500" },
  { label: "Volatility",     value: "12.85%",  sub: "Annualized σ",  color: "text-cyan-500" },
];

export function RollingStats() {
  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-foreground">Rolling Statistics</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Key performance and risk statistics over the portfolio lifetime
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-border/70 bg-background/40 p-4 hover:bg-accent/20 transition-colors duration-150"
          >
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
              {s.label}
            </p>
            <p className={`text-xl font-extrabold tracking-tight ${s.color}`}>{s.value}</p>
            {s.sub && <p className="text-[11px] text-muted-foreground mt-1">{s.sub}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
