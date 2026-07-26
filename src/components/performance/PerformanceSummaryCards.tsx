"use client";

import React from "react";

interface PerfCard {
  label: string;
  value: string;
  sub: string;
  isPositive: boolean;
  iconPath: string;
  gradient: string;
  iconColor: string;
}

const cards: PerfCard[] = [
  {
    label: "YTD Return",
    value: "+8.45%",
    sub: "+$96,560 this year",
    isPositive: true,
    iconColor: "text-emerald-500",
    gradient: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20",
    iconPath: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  },
  {
    label: "1-Year Return",
    value: "+14.25%",
    sub: "vs S&P 500 +9.90%",
    isPositive: true,
    iconColor: "text-blue-500",
    gradient: "from-blue-500/10 to-indigo-500/10 border-blue-500/20",
    iconPath: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    label: "3-Year Annualized",
    value: "+9.80%",
    sub: "+4.30% alpha vs benchmark",
    isPositive: true,
    iconColor: "text-violet-500",
    gradient: "from-violet-500/10 to-purple-500/10 border-violet-500/20",
    iconPath: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z",
  },
  {
    label: "Since Inception",
    value: "+26.77%",
    sub: "+$263,650 total gain",
    isPositive: true,
    iconColor: "text-amber-500",
    gradient: "from-amber-500/10 to-orange-500/10 border-amber-500/20",
    iconPath: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    label: "Best Month",
    value: "+12.40%",
    sub: "Nov 2025",
    isPositive: true,
    iconColor: "text-rose-400",
    gradient: "from-rose-500/10 to-pink-500/10 border-rose-500/20",
    iconPath: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
  },
];

export function PerformanceSummaryCards() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`relative rounded-2xl border bg-card/70 bg-gradient-to-br backdrop-blur-md p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${card.gradient}`}
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider leading-tight">
              {card.label}
            </p>
            <svg className={`w-5 h-5 shrink-0 ${card.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.iconPath} />
            </svg>
          </div>
          <p className={`text-2xl font-extrabold tracking-tight ${card.isPositive ? "text-emerald-500" : "text-rose-500"}`}>
            {card.value}
          </p>
          <p className="text-xs text-muted-foreground mt-1.5 font-medium">{card.sub}</p>
        </div>
      ))}
    </div>
  );
}
