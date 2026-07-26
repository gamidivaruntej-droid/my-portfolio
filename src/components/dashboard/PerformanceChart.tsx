"use client";

import React, { useState, useRef, useEffect } from "react";
import { mockPortfolioData } from "@/mock/portfolioData";
import { HistoricalValue } from "@/types";

type Timeframe = "1D" | "1W" | "1M" | "3M" | "1Y" | "ALL";

// Helper to generate simulated historical points based on selected timeframe
const generateTimeframeData = (timeframe: Timeframe): HistoricalValue[] => {
  const baseHistory = mockPortfolioData.performance.history;
  const currentVal = mockPortfolioData.summary.totalValue;

  switch (timeframe) {
    case "1D":
      return [
        { date: "09:30 AM", value: currentVal * 0.992, benchmarkValue: currentVal * 0.991 },
        { date: "10:30 AM", value: currentVal * 0.995, benchmarkValue: currentVal * 0.994 },
        { date: "11:30 AM", value: currentVal * 0.998, benchmarkValue: currentVal * 0.995 },
        { date: "12:30 PM", value: currentVal * 0.994, benchmarkValue: currentVal * 0.996 },
        { date: "01:30 PM", value: currentVal * 0.999, benchmarkValue: currentVal * 0.998 },
        { date: "02:30 PM", value: currentVal * 1.004, benchmarkValue: currentVal * 1.001 },
        { date: "03:30 PM", value: currentVal * 1.008, benchmarkValue: currentVal * 1.003 },
        { date: "04:00 PM", value: currentVal, benchmarkValue: currentVal * 1.002 }
      ];
    case "1W":
      return [
        { date: "Mon", value: currentVal * 0.982, benchmarkValue: currentVal * 0.980 },
        { date: "Tue", value: currentVal * 0.988, benchmarkValue: currentVal * 0.985 },
        { date: "Wed", value: currentVal * 0.994, benchmarkValue: currentVal * 0.991 },
        { date: "Thu", value: currentVal * 0.991, benchmarkValue: currentVal * 0.992 },
        { date: "Fri", value: currentVal, benchmarkValue: currentVal * 0.993 }
      ];
    case "1M":
      return Array.from({ length: 15 }).map((_, i) => {
        const day = i * 2 + 1;
        const ratio = 0.95 + (i / 14) * 0.05 + Math.sin(i) * 0.01;
        return {
          date: `Jun ${day}`,
          value: currentVal * ratio,
          benchmarkValue: currentVal * (ratio * 0.995 + 0.005)
        };
      });
    case "3M":
      return [
        { date: "Apr W1", value: currentVal * 0.92, benchmarkValue: currentVal * 0.93 },
        { date: "Apr W3", value: currentVal * 0.94, benchmarkValue: currentVal * 0.94 },
        { date: "May W1", value: currentVal * 0.93, benchmarkValue: currentVal * 0.95 },
        { date: "May W3", value: currentVal * 0.97, benchmarkValue: currentVal * 0.96 },
        { date: "Jun W1", value: currentVal * 0.99, benchmarkValue: currentVal * 0.98 },
        { date: "Jun W3", value: currentVal, benchmarkValue: currentVal * 0.99 }
      ];
    case "1Y":
      return baseHistory.slice(-12);
    case "ALL":
    default:
      return baseHistory;
  }
};

export function PerformanceChart() {
  const [timeframe, setTimeframe] = useState<Timeframe>("1Y");
  const [data, setData] = useState<HistoricalValue[]>([]);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setData(generateTimeframeData(timeframe));
  }, [timeframe]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (!containerRef.current || data.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    
    // Chart padding details
    const paddingLeft = 50;
    const paddingRight = 20;
    const chartWidth = rect.width - paddingLeft - paddingRight;

    // Calculate nearest data point index
    const relativeX = x - paddingLeft;
    const percentage = Math.min(Math.max(relativeX / chartWidth, 0), 1);
    const index = Math.round(percentage * (data.length - 1));

    setHoverIndex(index);

    // Position tooltip
    const tooltipX = paddingLeft + (index / (data.length - 1)) * chartWidth;
    setTooltipPos({ x: tooltipX, y: e.clientY - rect.top - 50 });
  };

  const handleMouseLeave = () => {
    setHoverIndex(null);
  };

  if (data.length === 0) return null;

  // Chart coordinates calculation
  const paddingLeft = 60;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 40;

  const width = 800;
  const height = 300;
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Find min/max values across both lines
  const values = data.map((d) => d.value);
  const benchmarkValues = data.map((d) => d.benchmarkValue || d.value);
  const allValues = [...values, ...benchmarkValues];
  
  const maxVal = Math.max(...allValues);
  const minVal = Math.min(...allValues);
  const range = maxVal - minVal || 1;

  // Coordinate mapper functions
  const getX = (idx: number) => paddingLeft + (idx / (data.length - 1)) * chartWidth;
  const getY = (val: number) => paddingTop + (1 - (val - minVal) / range) * chartHeight;

  // Generate path coordinates
  const mainPoints = data.map((d, i) => `${getX(i)},${getY(d.value)}`).join(" ");
  const benchmarkPoints = data
    .map((d, i) => `${getX(i)},${getY(d.benchmarkValue || d.value)}`)
    .join(" ");

  // Fill area for gradient
  const firstPointX = getX(0);
  const lastPointX = getX(data.length - 1);
  const chartBottomY = height - paddingBottom;
  const mainAreaPoints = `${firstPointX},${chartBottomY} ${mainPoints} ${lastPointX},${chartBottomY}`;

  // Y-axis grid lines (4 lines)
  const yGridLines = Array.from({ length: 4 }).map((_, i) => {
    const ratio = i / 3;
    const value = minVal + ratio * range;
    const y = getY(value);
    return { y, value };
  });

  return (
    <div ref={containerRef} className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 flex flex-col gap-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-foreground">Portfolio Performance</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Compare growth and performance tracking against the S&P 500 Index
          </p>
        </div>

        {/* Time filters */}
        <div className="flex bg-accent/40 border border-border/50 p-1 rounded-xl w-fit">
          {(["1D", "1W", "1M", "3M", "1Y", "ALL"] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                timeframe === tf
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-[300px]">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="overflow-visible"
        >
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.25" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {yGridLines.map((line, idx) => (
            <g key={idx}>
              <line
                x1={paddingLeft}
                y1={line.y}
                x2={width - paddingRight}
                y2={line.y}
                stroke="currentColor"
                className="text-border/40"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text
                x={paddingLeft - 8}
                y={line.y + 4}
                className="text-[10px] font-medium text-muted-foreground fill-current text-right"
                textAnchor="end"
              >
                ${line.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </text>
            </g>
          ))}

          {/* X-axis labels (render first, middle, last to be clean) */}
          <text
            x={getX(0)}
            y={height - 15}
            className="text-[10px] font-semibold text-muted-foreground fill-current"
            textAnchor="start"
          >
            {data[0].date}
          </text>
          <text
            x={getX(Math.floor(data.length / 2))}
            y={height - 15}
            className="text-[10px] font-semibold text-muted-foreground fill-current"
            textAnchor="middle"
          >
            {data[Math.floor(data.length / 2)].date}
          </text>
          <text
            x={getX(data.length - 1)}
            y={height - 15}
            className="text-[10px] font-semibold text-muted-foreground fill-current"
            textAnchor="end"
          >
            {data[data.length - 1].date}
          </text>

          {/* Benchmark line */}
          <polyline
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            points={benchmarkPoints}
            className="opacity-70"
          />

          {/* Area under curve */}
          <polygon fill="url(#areaGradient)" points={mainAreaPoints} />

          {/* Main portfolio line */}
          <polyline
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={mainPoints}
          />

          {/* Hover tracker cursor */}
          {hoverIndex !== null && (
            <g>
              <line
                x1={getX(hoverIndex)}
                y1={paddingTop}
                x2={getX(hoverIndex)}
                y2={height - paddingBottom}
                stroke="hsl(var(--primary))"
                strokeWidth="1.5"
              />
              <circle
                cx={getX(hoverIndex)}
                cy={getY(data[hoverIndex].value)}
                r="5"
                fill="hsl(var(--background))"
                stroke="hsl(var(--primary))"
                strokeWidth="2.5"
              />
              <circle
                cx={getX(hoverIndex)}
                cy={getY(data[hoverIndex].benchmarkValue || data[hoverIndex].value)}
                r="4"
                fill="hsl(var(--background))"
                stroke="#94a3b8"
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {/* Tooltip Popup */}
        {hoverIndex !== null && (
          <div
            style={{
              position: "absolute",
              left: `${(tooltipPos.x / width) * 100}%`,
              top: `${tooltipPos.y}px`,
              transform: "translateX(-50%)",
              pointerEvents: "none",
            }}
            className="z-20 flex flex-col gap-1 rounded-xl border border-border bg-card p-3 shadow-xl text-xs min-w-[150px]"
          >
            <span className="font-semibold text-muted-foreground">{data[hoverIndex].date}</span>
            <div className="flex justify-between gap-4 mt-1">
              <span className="text-foreground">Portfolio:</span>
              <span className="font-bold text-primary">
                ${data[hoverIndex].value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
            </div>
            {data[hoverIndex].benchmarkValue && (
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">S&P 500:</span>
                <span className="font-semibold text-muted-foreground">
                  ${data[hoverIndex].benchmarkValue?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Chart Legend */}
      <div className="flex justify-center gap-6 text-xs font-semibold">
        <div className="flex items-center gap-2">
          <span className="w-3 h-0.5 bg-primary border-t border-primary rounded-full" />
          <span className="text-foreground">Total Portfolio</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-0.5 border-t-2 border-dashed border-slate-400 rounded-full" />
          <span className="text-muted-foreground">S&P 500 Index</span>
        </div>
      </div>
    </div>
  );
}
