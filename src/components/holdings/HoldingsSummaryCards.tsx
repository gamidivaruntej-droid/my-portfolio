"use client";

import React from "react";
import { Holding } from "@/types";

interface Props {
  holdings: Holding[];
}

function fmt(n: number, decimals = 2) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function HoldingsSummaryCards({ holdings }: Props) {
  if (!holdings.length) return null;

  const totalValue = holdings.reduce((s, h) => s + h.marketValue, 0);
  const largest = [...holdings].sort((a, b) => b.marketValue - a.marketValue)[0];
  const best = [...holdings].sort((a, b) => b.unrealizedGainLossPercentage - a.unrealizedGainLossPercentage)[0];
  const worst = [...holdings].sort((a, b) => a.unrealizedGainLossPercentage - b.unrealizedGainLossPercentage)[0];
  const avgReturn =
    holdings.reduce((s, h) => s + h.unrealizedGainLossPercentage, 0) / holdings.length;

  const cards = [
    {
      label: "Total Holdings",
      value: holdings.length.toString(),
      sub: `$${(totalValue / 1_000_000).toFixed(2)}M total value`,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      iconColor: "text-blue-500",
      cardGradient: "from-blue-500/10 to-indigo-500/10 border-blue-500/20",
      positive: true,
    },
    {
      label: "Largest Holding",
      value: largest.symbol,
      sub: `$${fmt(largest.marketValue, 0)} · ${fmt(largest.allocationPercentage)}%`,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      iconColor: "text-amber-500",
      cardGradient: "from-amber-500/10 to-yellow-500/10 border-amber-500/20",
      positive: true,
    },
    {
      label: "Best Performer",
      value: best.symbol,
      sub: `+${fmt(best.unrealizedGainLossPercentage)}% · +$${fmt(best.unrealizedGainLoss, 0)}`,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      iconColor: "text-emerald-500",
      cardGradient: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20",
      positive: true,
    },
    {
      label: "Worst Performer",
      value: worst.symbol,
      sub: `${fmt(worst.unrealizedGainLossPercentage)}% · $${fmt(worst.unrealizedGainLoss, 0)}`,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
        </svg>
      ),
      iconColor: "text-rose-500",
      cardGradient: "from-rose-500/10 to-pink-500/10 border-rose-500/20",
      positive: false,
    },
    {
      label: "Average Return",
      value: `${avgReturn >= 0 ? "+" : ""}${fmt(avgReturn)}%`,
      sub: `Across all ${holdings.length} positions`,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      iconColor: "text-violet-500",
      cardGradient: "from-violet-500/10 to-purple-500/10 border-violet-500/20",
      positive: avgReturn >= 0,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`relative rounded-2xl border bg-card/70 bg-gradient-to-br backdrop-blur-md p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${card.cardGradient}`}
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider leading-tight">
              {card.label}
            </p>
            <span className={`shrink-0 ${card.iconColor}`}>{card.icon}</span>
          </div>
          <p className="text-2xl font-extrabold tracking-tight text-foreground">
            {card.value}
          </p>
          <p
            className={`text-xs font-medium mt-1.5 ${
              card.positive ? "text-emerald-500" : "text-rose-500"
            }`}
          >
            {card.sub}
          </p>
        </div>
      ))}
    </div>
  );
}
