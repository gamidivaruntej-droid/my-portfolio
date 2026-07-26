"use client";

import React from "react";
import { mockPortfolioData } from "@/mock/portfolioData";

function MiniSparkline({ data, isPositive }: { data: number[]; isPositive: boolean }) {
  const width = 100;
  const height = 30;
  const padding = 2;
  
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((val, index) => {
      const x = padding + (index / (data.length - 1)) * (width - padding * 2);
      const y = padding + (1 - (val - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const color = isPositive ? "#10b981" : "#ef4444";

  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export default function RiskScoreWidget() {
  const { risk } = mockPortfolioData;
  const sparklineData = [1.5, 1.62, 1.58, 1.72, 1.79, 1.84];

  return (
    <div className="flex flex-col justify-between h-full bg-gradient-to-br from-amber-500/5 to-orange-500/5 p-4 rounded-xl border border-amber-500/10">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
            Risk Profile (Sharpe)
          </span>
          <h3 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
            {risk.sharpeRatio} Sharpe
          </h3>
        </div>
        <div className="p-2 rounded-xl bg-background/50 border border-border/40 shadow-inner">
          <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
      </div>
      
      <div className="flex justify-between items-end mt-4">
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
          Beta: {risk.beta} | VaR: ${risk.valueAtRisk.toLocaleString()}
        </span>
        <div className="opacity-80 hover:opacity-100 transition-opacity duration-200">
          <MiniSparkline data={sparklineData} isPositive={true} />
        </div>
      </div>
    </div>
  );
}
