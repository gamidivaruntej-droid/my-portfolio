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

export default function DailyPLWidget() {
  const { summary } = mockPortfolioData;
  const sparklineData = [-2000, 1500, -800, 4200, 3100, 15420];
  const isPositive = summary.dayChange >= 0;

  return (
    <div className="flex flex-col justify-between h-full bg-gradient-to-br from-emerald-500/5 to-teal-500/5 p-4 rounded-xl border border-emerald-500/10">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
            Daily Profit / Loss
          </span>
          <h3 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
            {isPositive ? "+" : ""}${summary.dayChange.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
        </div>
        <div className="p-2 rounded-xl bg-background/50 border border-border/40 shadow-inner">
          <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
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
          {summary.dayChangePercentage}% daily return
        </span>
        <div className="opacity-80 hover:opacity-100 transition-opacity duration-200">
          <MiniSparkline data={sparklineData} isPositive={isPositive} />
        </div>
      </div>
    </div>
  );
}
