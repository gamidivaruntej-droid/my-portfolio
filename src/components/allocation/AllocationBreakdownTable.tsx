"use client";

import React from "react";

interface AllocationRow {
  name: string;
  value: number;
  pct: number;
  target: number;
  color: string;
}

interface Props {
  data: AllocationRow[];
  title: string;
}

function fmt(n: number, d = 2) {
  return n.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
}

export function AllocationBreakdownTable({ data, title }: Props) {
  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md shadow-sm overflow-hidden">
      <div className="p-6 pb-4">
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Current vs target weights with rebalancing signals
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-xs">
          <thead className="bg-card/80 border-y border-border">
            <tr className="text-muted-foreground uppercase tracking-wider font-bold">
              <th className="py-3.5 px-5 text-left">Category</th>
              <th className="py-3.5 px-5 text-right">Value</th>
              <th className="py-3.5 px-5 text-right">Current</th>
              <th className="py-3.5 px-5 text-right">Target</th>
              <th className="py-3.5 px-5 text-right">Drift</th>
              <th className="py-3.5 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {data.map((row, i) => {
              const drift = row.pct - row.target;
              const absDrift = Math.abs(drift);
              const needsRebal = absDrift > 3;

              return (
                <tr key={i} className="hover:bg-accent/30 transition-colors duration-150">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: row.color }} />
                      <span className="font-semibold text-foreground">{row.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-right font-bold text-foreground">
                    ${fmt(row.value, 0)}
                  </td>
                  <td className="py-4 px-5 text-right font-bold" style={{ color: row.color }}>
                    {fmt(row.pct)}%
                  </td>
                  <td className="py-4 px-5 text-right text-muted-foreground font-semibold">
                    {fmt(row.target)}%
                  </td>
                  <td className="py-4 px-5 text-right">
                    <span className={`font-bold ${
                      absDrift < 1
                        ? "text-muted-foreground"
                        : drift > 0
                        ? "text-amber-500"
                        : "text-blue-500"
                    }`}>
                      {drift > 0 ? "+" : ""}{fmt(drift)}%
                    </span>
                  </td>
                  <td className="py-4 px-5 text-right">
                    {needsRebal ? (
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        drift > 0
                          ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                          : "bg-blue-500/10 text-blue-400 border border-blue-400/20"
                      }`}>
                        {drift > 0 ? "↓ Trim" : "↑ Add"}
                      </span>
                    ) : (
                      <span className="text-[10px] text-muted-foreground font-semibold">✓ On track</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
