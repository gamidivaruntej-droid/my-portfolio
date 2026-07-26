"use client";

import React, { useState } from "react";
import { AllocationItem } from "@/types";

interface Props {
  data: AllocationItem[];
  title: string;
  subtitle?: string;
  totalValue: number;
}

function fmtDollar(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  return `$${(n / 1000).toFixed(0)}K`;
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const sx = cx + r * Math.cos(toRad(startAngle - 90));
  const sy = cy + r * Math.sin(toRad(startAngle - 90));
  const ex = cx + r * Math.cos(toRad(endAngle - 90));
  const ey = cy + r * Math.sin(toRad(endAngle - 90));
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${sx} ${sy} A ${r} ${r} 0 ${large} 1 ${ex} ${ey} Z`;
}

export function AllocationDonutChart({ data, title, subtitle, totalValue }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);

  const cx = 130, cy = 130, outerR = 110, innerR = 65;
  let cumAngle = 0;

  const segments = data.map((item, i) => {
    const startAngle = cumAngle;
    const sweep = (item.percentage / 100) * 360;
    cumAngle += sweep;
    const endAngle = cumAngle;
    const midAngle = startAngle + sweep / 2;
    const isHov = hovered === i;
    const r = isHov ? outerR + 6 : outerR;
    return {
      ...item,
      startAngle,
      endAngle,
      midAngle,
      path: describeArc(cx, cy, r, startAngle, endAngle),
      innerPath: describeArc(cx, cy, innerR, startAngle, endAngle),
    };
  });

  const hoveredItem = hovered !== null ? data[hovered] : null;

  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start">
        {/* Donut */}
        <div className="relative shrink-0" style={{ width: 260, height: 260 }}>
          <svg width={260} height={260} viewBox="0 0 260 260">
            {segments.map((seg, i) => (
              <path
                key={i}
                d={seg.path}
                fill={seg.color}
                opacity={hovered === null ? 0.9 : hovered === i ? 1 : 0.35}
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ filter: hovered === i ? `drop-shadow(0 0 8px ${seg.color}80)` : "none" }}
              />
            ))}
            {/* Hole */}
            <circle cx={cx} cy={cy} r={innerR} fill="hsl(var(--card))" />
            {/* Center text */}
            {hoveredItem ? (
              <>
                <text x={cx} y={cy - 10} textAnchor="middle" fontSize="11" fontWeight="800" fill={hoveredItem.color}>
                  {hoveredItem.name}
                </text>
                <text x={cx} y={cy + 8} textAnchor="middle" fontSize="16" fontWeight="800" fill="currentColor" className="fill-current">
                  {hoveredItem.percentage.toFixed(1)}%
                </text>
                <text x={cx} y={cy + 24} textAnchor="middle" fontSize="9" fontWeight="600" opacity="0.5" fill="currentColor" className="fill-current">
                  {fmtDollar(hoveredItem.value)}
                </text>
              </>
            ) : (
              <>
                <text x={cx} y={cy - 6} textAnchor="middle" fontSize="10" fontWeight="600" opacity="0.5" fill="currentColor" className="fill-current">
                  Total
                </text>
                <text x={cx} y={cy + 14} textAnchor="middle" fontSize="18" fontWeight="800" fill="currentColor" className="fill-current">
                  {fmtDollar(totalValue)}
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2.5 w-full">
          {data.map((item, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-default transition-all duration-200 ${
                hovered === i ? "bg-accent/50" : "hover:bg-accent/20"
              }`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-semibold text-foreground truncate">{item.name}</span>
                  <span className="text-sm font-extrabold ml-2 shrink-0" style={{ color: item.color }}>
                    {item.percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">{fmtDollar(item.value)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
