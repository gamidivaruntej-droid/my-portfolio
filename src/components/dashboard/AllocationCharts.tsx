"use client";

import React, { useState } from "react";

interface AllocationData {
  name: string;
  percentage: number;
  value: number;
  color: string;
}

const assetData: AllocationData[] = [
  { name: "Equity", percentage: 54, value: 674271.00, color: "#3b82f6" },      // Blue
  { name: "Bonds", percentage: 15, value: 187297.50, color: "#10b981" },       // Emerald
  { name: "ETFs", percentage: 16, value: 199784.00, color: "#8b5cf6" },        // Violet
  { name: "Cash", percentage: 8, value: 99892.00, color: "#6b7280" },          // Gray
  { name: "Commodities", percentage: 7, value: 87405.50, color: "#f59e0b" },   // Amber
];

const sectorData: AllocationData[] = [
  { name: "Technology", percentage: 35, value: 437027.50, color: "#06b6d4" },  // Cyan
  { name: "Finance", percentage: 15, value: 187297.50, color: "#3b82f6" },     // Blue
  { name: "Healthcare", percentage: 12, value: 149838.00, color: "#14b8a6" },  // Teal
  { name: "Energy", percentage: 10, value: 124865.00, color: "#ef4444" },      // Red
  { name: "Consumer", percentage: 12, value: 149838.00, color: "#f97316" },    // Orange
  { name: "Industrial", percentage: 8, value: 99892.00, color: "#84cc16" },    // Lime
  { name: "Utilities", percentage: 8, value: 99892.00, color: "#a855f7" },     // Purple
];

function SVGDonutChart({ data }: { data: AllocationData[] }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const radius = 50;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius; // ~314.16
  
  let accumulatedPercent = 0;

  return (
    <div className="flex flex-col items-center sm:flex-row gap-6 justify-center">
      <div className="relative w-44 h-44 flex items-center justify-center">
        <svg width="170" height="170" viewBox="0 0 120 120" className="transform -rotate-90">
          {data.map((item, idx) => {
            const dashArray = circumference;
            const dashOffset = circumference - (item.percentage / 100) * circumference;
            const rotation = (accumulatedPercent / 100) * 360;
            accumulatedPercent += item.percentage;

            const isHovered = hoveredIndex === idx;

            return (
              <circle
                key={item.name}
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth={isHovered ? strokeWidth + 3 : strokeWidth}
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                transform={`rotate(${rotation} 60 60)`}
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            );
          })}
        </svg>

        {/* Center Label */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            {hoveredIndex !== null ? data[hoveredIndex].name : "Asset Class"}
          </span>
          <span className="text-xl font-extrabold text-foreground">
            {hoveredIndex !== null 
              ? `${data[hoveredIndex].percentage}%` 
              : `${data.length} Sects`
            }
          </span>
          <span className="text-[9px] font-medium text-muted-foreground mt-0.5">
            {hoveredIndex !== null 
              ? `$${data[hoveredIndex].value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
              : "$1.25M Total"
            }
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex-1 flex flex-col gap-2 min-w-[150px]">
        {data.map((item, idx) => (
          <div
            key={item.name}
            className={`flex items-center justify-between p-1.5 rounded-lg transition-colors duration-200 cursor-pointer ${
              hoveredIndex === idx ? "bg-accent/40" : ""
            }`}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-md" style={{ backgroundColor: item.color }} />
              <span className="text-xs font-semibold text-foreground">{item.name}</span>
            </div>
            <span className="text-xs font-bold text-muted-foreground">
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AllocationCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Asset Allocation */}
      <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
        <h3 className="text-lg font-bold text-foreground">Asset Allocation</h3>
        <p className="text-xs text-muted-foreground mt-0.5 mb-6">
          Strategic distribution across different asset classes
        </p>
        <SVGDonutChart data={assetData} />
      </div>

      {/* Sector Allocation */}
      <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
        <h3 className="text-lg font-bold text-foreground">Sector Allocation</h3>
        <p className="text-xs text-muted-foreground mt-0.5 mb-6">
          Equity exposure breakdown by industry sectors
        </p>
        <SVGDonutChart data={sectorData} />
      </div>
    </div>
  );
}
