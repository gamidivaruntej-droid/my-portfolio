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

export default function PortfolioValueWidget() {
  const { summary } = mockPortfolioData;
  const sparklineData = [1210000, 1205000, 1222000, 1218000, 1235000, 1248650];
  const isPositive = summary.dayChange >= 0;

  return (
    <div className="flex flex-col justify-between h-full bg-gradient-to-br from-blue-500/5 to-indigo-500/5 p-4 rounded-xl border border-blue-500/10">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
            Total Portfolio Value
          </span>
          <h3 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
            ${summary.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
        </div>
        <div className="p-2 rounded-xl bg-background/50 border border-border/40 shadow-inner">
          <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
      
      <div className="flex justify-between items-end mt-4">
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            isPositive
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
          }`}
        >
          +${summary.dayChange.toLocaleString(undefined, { minimumFractionDigits: 2 })} (+{summary.dayChangePercentage}%) Today
        </span>
        <div className="opacity-80 hover:opacity-100 transition-opacity duration-200">
          <MiniSparkline data={sparklineData} isPositive={isPositive} />
        </div>
      </div>
    </div>
  );
}
