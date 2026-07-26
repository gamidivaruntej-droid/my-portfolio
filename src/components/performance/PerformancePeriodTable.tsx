"use client";

import React from "react";

interface PerfRow {
  period: string;
  portfolio: number;
  benchmark: number;
  alpha: number;
}

const rows: PerfRow[] = [
  { period: "1 Month",          portfolio:  1.52, benchmark:  1.34, alpha:  0.18 },
  { period: "3 Months",         portfolio:  4.34, benchmark:  3.87, alpha:  0.47 },
  { period: "6 Months",         portfolio:  9.42, benchmark:  7.10, alpha:  2.32 },
  { period: "Year-to-Date",     portfolio:  8.45, benchmark:  6.20, alpha:  2.25 },
  { period: "1 Year",           portfolio: 14.25, benchmark:  9.90, alpha:  4.35 },
  { period: "3 Years (Ann.)",   portfolio:  9.80, benchmark:  7.50, alpha:  2.30 },
  { period: "Since Inception",  portfolio: 26.77, benchmark: 16.77, alpha: 10.00 },
];

function Cell({ value, highlight }: { value: number; highlight?: boolean }) {
  const pos = value >= 0;
  return (
    <td className="py-4 px-5 text-right">
      <span className={`font-bold text-sm ${
        highlight
          ? pos ? "text-emerald-500" : "text-rose-500"
          : pos ? "text-emerald-500" : "text-rose-500"
      }`}>
        {pos ? "+" : ""}{value.toFixed(2)}%
      </span>
    </td>
  );
}

export function PerformancePeriodTable() {
  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md shadow-sm overflow-hidden">
      <div className="p-6 pb-4">
        <h3 className="text-lg font-bold text-foreground">Period Performance</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Returns versus S&P 500 benchmark across key time horizons
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-xs">
          <thead className="bg-card/80 border-y border-border">
            <tr className="text-muted-foreground uppercase tracking-wider font-bold">
              <th className="py-3.5 px-5 text-left">Period</th>
              <th className="py-3.5 px-5 text-right">Portfolio</th>
              <th className="py-3.5 px-5 text-right">S&P 500</th>
              <th className="py-3.5 px-5 text-right">Alpha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {rows.map((row, i) => (
              <tr key={i} className="hover:bg-accent/30 transition-colors duration-150">
                <td className="py-4 px-5 font-semibold text-foreground">{row.period}</td>
                <Cell value={row.portfolio} />
                <td className="py-4 px-5 text-right font-semibold text-slate-400">
                  +{row.benchmark.toFixed(2)}%
                </td>
                <td className="py-4 px-5 text-right">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-bold text-xs ${
                    row.alpha >= 0
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-rose-500/10 text-rose-500"
                  }`}>
                    {row.alpha >= 0 ? "+" : ""}{row.alpha.toFixed(2)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
