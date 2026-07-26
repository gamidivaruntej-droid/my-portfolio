"use client";

import React from "react";
import { AllocationDonutChart } from "@/components/allocation/AllocationDonutChart";
import { AllocationBreakdownTable } from "@/components/allocation/AllocationBreakdownTable";

const assetAllocation = [
  { name: "Equities",      value: 673025, percentage: 53.90, color: "#3b82f6" },
  { name: "Fixed Income",  value: 181000, percentage: 14.50, color: "#10b981" },
  { name: "Crypto",        value: 120620, percentage: 9.66,  color: "#8b5cf6" },
  { name: "ETF",           value: 144936, percentage: 11.61, color: "#f59e0b" },
  { name: "Cash",          value: 90000,  percentage: 7.21,  color: "#6b7280" },
  { name: "Other",         value: 39069,  percentage: 3.12,  color: "#ec4899" },
];

const sectorAllocation = [
  { name: "Technology",           value: 700235, percentage: 56.08, color: "#06b6d4" },
  { name: "Govt/Corporate",       value: 181000, percentage: 14.50, color: "#64748b" },
  { name: "Cryptocurrency",       value: 120620, percentage: 9.66,  color: "#ec4899" },
  { name: "Consumer Discretionary",value: 160398,percentage: 12.84, color: "#f97316" },
  { name: "Financials",           value: 79140,  percentage: 6.34,  color: "#84cc16" },
  { name: "Communication Svcs",   value: 201560, percentage: 16.14, color: "#14b8a6" },
];

const assetTableData = [
  { name: "Equities",     value: 673025, pct: 53.90, target: 55.00, color: "#3b82f6" },
  { name: "Fixed Income", value: 181000, pct: 14.50, target: 15.00, color: "#10b981" },
  { name: "ETF",          value: 144936, pct: 11.61, target: 10.00, color: "#f59e0b" },
  { name: "Crypto",       value: 120620, pct: 9.66,  target: 5.00,  color: "#8b5cf6" },
  { name: "Cash",         value: 90000,  pct: 7.21,  target: 10.00, color: "#6b7280" },
  { name: "Other",        value: 39069,  pct: 3.12,  target: 5.00,  color: "#ec4899" },
];

const sectorTableData = [
  { name: "Technology",            value: 700235, pct: 56.08, target: 45.00, color: "#06b6d4" },
  { name: "Govt/Corporate",        value: 181000, pct: 14.50, target: 15.00, color: "#64748b" },
  { name: "Consumer Discretionary",value: 160398, pct: 12.84, target: 15.00, color: "#f97316" },
  { name: "Communication Services",value: 201560, pct: 16.14, target: 10.00, color: "#14b8a6" },
  { name: "Financials",            value: 79140,  pct: 6.34,  target: 8.00,  color: "#84cc16" },
  { name: "Cryptocurrency",        value: 120620, pct: 9.66,  target: 5.00,  color: "#ec4899" },
];

const TOTAL_VALUE = 1248650;

const diversificationFactors = [
  { label: "Asset Classes",     score: 6,   max: 8,   note: "6 classes" },
  { label: "Sectors",           score: 6,   max: 11,  note: "6 of 11 GICS" },
  { label: "Geographic Spread", score: 3,   max: 5,   note: "Mostly USA" },
  { label: "Correlation Risk",  score: 65,  max: 100, note: "Moderate correlation" },
  { label: "Concentration Risk",score: 58,  max: 100, note: "Top 3 = 56.1%" },
];

export default function AllocationsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
            Asset Allocation
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Portfolio diversification, weight distribution, and rebalancing signals
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          Live · {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
        </div>
      </div>

      {/* Diversification Score Bar */}
      <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-5">
          <div>
            <h3 className="text-lg font-bold text-foreground">Diversification Score</h3>
            <p className="text-xs text-muted-foreground mt-0.5">How well diversified is your portfolio?</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-4xl font-extrabold text-amber-500">72</span>
            <div>
              <p className="text-xs font-bold text-amber-500">Moderate</p>
              <p className="text-[10px] text-muted-foreground">out of 100</p>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {diversificationFactors.map((f) => {
            const pct = typeof f.max === "number" && f.max <= 11
              ? (f.score / f.max) * 100
              : f.score;
            return (
              <div key={f.label} className="flex items-center gap-4">
                <span className="text-xs font-semibold text-muted-foreground w-36 shrink-0">{f.label}</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: pct >= 70 ? "#10b981" : pct >= 45 ? "#f59e0b" : "#ef4444",
                    }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-28 text-right shrink-0">{f.note}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Donuts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AllocationDonutChart
          data={assetAllocation}
          title="Asset Class Allocation"
          subtitle="Distribution by investment type"
          totalValue={TOTAL_VALUE}
        />
        <AllocationDonutChart
          data={sectorAllocation}
          title="Sector Allocation"
          subtitle="Exposure by market sector"
          totalValue={TOTAL_VALUE}
        />
      </div>

      {/* Two Breakdown Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AllocationBreakdownTable data={assetTableData} title="Asset Class vs Target" />
        <AllocationBreakdownTable data={sectorTableData} title="Sector vs Target" />
      </div>
    </div>
  );
}
