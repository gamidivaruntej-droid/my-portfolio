"use client";

import React from "react";
import { PerformanceSummaryCards } from "@/components/performance/PerformanceSummaryCards";
import { PortfolioGrowthChart } from "@/components/performance/PortfolioGrowthChart";
import { MonthlyReturnsHeatmap } from "@/components/performance/MonthlyReturnsHeatmap";
import { PerformancePeriodTable } from "@/components/performance/PerformancePeriodTable";
import { ReturnComparisonBars } from "@/components/performance/ReturnComparisonBars";
import { RollingStats } from "@/components/performance/RollingStats";

export default function PerformancePage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
            Performance Analytics
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Historical returns, benchmark comparisons, and trend analysis
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          Benchmark: S&P 500 · Updated daily
        </div>
      </div>

      {/* Summary Return Cards */}
      <PerformanceSummaryCards />

      {/* Main Growth Chart */}
      <PortfolioGrowthChart />

      {/* Two-column: Comparison Bars + Rolling Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReturnComparisonBars />
        <RollingStats />
      </div>

      {/* Monthly Heatmap */}
      <MonthlyReturnsHeatmap />

      {/* Period Table */}
      <PerformancePeriodTable />
    </div>
  );
}
