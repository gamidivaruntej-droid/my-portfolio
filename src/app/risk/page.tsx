"use client";

import React from "react";
import { RiskGauge } from "@/components/risk/RiskGauge";
import { RiskMetricsCards } from "@/components/risk/RiskMetricsCards";
import { RiskConcentration } from "@/components/risk/RiskConcentration";
import { DrawdownChart } from "@/components/risk/DrawdownChart";

export default function RiskPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
            Risk Analytics
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Portfolio risk metrics, drawdown analysis, and concentration insights
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
          Risk model: 95% confidence · Daily VaR
        </div>
      </div>

      {/* Gauge + Metrics Cards side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <RiskGauge score={42} label="Overall Risk Score" />
        </div>
        <div className="lg:col-span-3">
          <RiskMetricsCards />
        </div>
      </div>

      {/* Drawdown Chart */}
      <DrawdownChart />

      {/* Risk Concentration */}
      <RiskConcentration />
    </div>
  );
}
