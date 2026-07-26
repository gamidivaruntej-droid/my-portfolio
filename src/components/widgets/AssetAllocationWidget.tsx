"use client";

import React, { useState } from "react";

interface AllocationData {
  name: string;
  percentage: number;
  value: number;
  color: string;
}

const assetData: AllocationData[] = [
  { name: "Equity", percentage: 54, value: 674271.00, color: "#3b82f6" },
  { name: "Bonds", percentage: 15, value: 187297.50, color: "#10b981" },
  { name: "ETFs", percentage: 16, value: 199784.00, color: "#8b5cf6" },
  { name: "Cash", percentage: 8, value: 99892.00, color: "#6b7280" },
  { name: "Commodities", percentage: 7, value: 87405.50, color: "#f59e0b" },
];

export default function AssetAllocationWidget() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const radius = 50;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  return (
    <div className="flex flex-col h-full bg-card p-4 rounded-xl border border-border/60">
      <div>
        <h3 className="text-sm font-bold text-foreground">Asset Allocation</h3>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          Strategic distribution across different asset classes
        </p>
      </div>

      <div className="flex-1 flex flex-col sm:flex-row items-center gap-6 justify-center mt-4">
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg width="140" height="140" viewBox="0 0 120 120" className="transform -rotate-90">
            {assetData.map((item, idx) => {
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

          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
              {hoveredIndex !== null ? assetData[hoveredIndex].name : "Total Value"}
            </span>
            <span className="text-base font-black text-foreground">
              {hoveredIndex !== null 
                ? `${assetData[hoveredIndex].percentage}%` 
                : "$1.25M"
              }
            </span>
            <span className="text-[8px] font-medium text-muted-foreground">
              {hoveredIndex !== null 
                ? `$${assetData[hoveredIndex].value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
                : "Portfolio"
              }
            </span>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-1.5 w-full">
          {assetData.map((item, idx) => (
            <div
              key={item.name}
              className={`flex items-center justify-between p-1 rounded-lg transition-colors duration-200 cursor-pointer ${
                hoveredIndex === idx ? "bg-accent/40" : ""
              }`}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-md" style={{ backgroundColor: item.color }} />
                <span className="text-xs font-semibold text-foreground truncate max-w-[80px]">{item.name}</span>
              </div>
              <span className="text-xs font-bold text-muted-foreground">
                {item.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
