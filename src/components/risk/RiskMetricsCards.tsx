"use client";

import React from "react";

interface RiskCard {
  label: string;
  value: string;
  description: string;
  interpretation: string;
  isGood: boolean;
  gradient: string;
  iconColor: string;
  iconPath: string;
}

const cards: RiskCard[] = [
  {
    label: "Sharpe Ratio",
    value: "1.84",
    description: "Risk-adjusted return per unit of volatility",
    interpretation: "Excellent (>1.5)",
    isGood: true,
    iconColor: "text-emerald-500",
    gradient: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20",
    iconPath: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    label: "Beta",
    value: "1.12",
    description: "Sensitivity to market movements",
    interpretation: "Slightly aggressive",
    isGood: true,
    iconColor: "text-blue-500",
    gradient: "from-blue-500/10 to-indigo-500/10 border-blue-500/20",
    iconPath: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  },
  {
    label: "Alpha",
    value: "+3.45%",
    description: "Excess return above benchmark",
    interpretation: "Strong outperformance",
    isGood: true,
    iconColor: "text-violet-500",
    gradient: "from-violet-500/10 to-purple-500/10 border-violet-500/20",
    iconPath: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
  },
  {
    label: "Value at Risk",
    value: "$42,500",
    description: "Max expected 1-day loss (95% CI)",
    interpretation: "3.40% of portfolio",
    isGood: true,
    iconColor: "text-amber-500",
    gradient: "from-amber-500/10 to-orange-500/10 border-amber-500/20",
    iconPath: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
  },
  {
    label: "Max Drawdown",
    value: "−14.20%",
    description: "Largest peak-to-trough decline",
    interpretation: "Moderate risk",
    isGood: false,
    iconColor: "text-rose-500",
    gradient: "from-rose-500/10 to-pink-500/10 border-rose-500/20",
    iconPath: "M13 17h8m0 0V9m0 8l-8-8-4 4-6-6",
  },
  {
    label: "Sortino Ratio",
    value: "2.15",
    description: "Return per unit of downside risk",
    interpretation: "Very good (>2.0)",
    isGood: true,
    iconColor: "text-cyan-500",
    gradient: "from-cyan-500/10 to-sky-500/10 border-cyan-500/20",
    iconPath: "M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4",
  },
];

export function RiskMetricsCards() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {cards.map((c) => (
        <div
          key={c.label}
          className={`rounded-2xl border bg-card/70 bg-gradient-to-br backdrop-blur-md p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${c.gradient}`}
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider leading-tight">
              {c.label}
            </p>
            <svg className={`w-5 h-5 shrink-0 ${c.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={c.iconPath} />
            </svg>
          </div>
          <p className={`text-2xl font-extrabold tracking-tight ${c.isGood ? "text-foreground" : "text-rose-500"}`}>
            {c.value}
          </p>
          <p className="text-[11px] text-muted-foreground mt-1">{c.description}</p>
          <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${
            c.isGood
              ? "bg-emerald-500/10 text-emerald-500"
              : "bg-amber-500/10 text-amber-500"
          }`}>
            {c.interpretation}
          </span>
        </div>
      ))}
    </div>
  );
}
