"use client";

import React, { useState, useRef } from "react";

type Timeframe = "1M" | "3M" | "6M" | "1Y" | "ALL";

interface DataPoint {
  date: string;
  portfolio: number;
  benchmark: number;
}

const ALL_DATA: DataPoint[] = [
  { date: "Jun '25", portfolio: 985000, benchmark: 985000 },
  { date: "Jul '25", portfolio: 1012000, benchmark: 1002000 },
  { date: "Aug '25", portfolio: 998000, benchmark: 994000 },
  { date: "Sep '25", portfolio: 1025000, benchmark: 1010000 },
  { date: "Oct '25", portfolio: 1045000, benchmark: 1024000 },
  { date: "Nov '25", portfolio: 1080000, benchmark: 1045000 },
  { date: "Dec '25", portfolio: 1125000, benchmark: 1070000 },
  { date: "Jan '26", portfolio: 1110000, benchmark: 1060000 },
  { date: "Feb '26", portfolio: 1142000, benchmark: 1082000 },
  { date: "Mar '26", portfolio: 1185000, benchmark: 1115000 },
  { date: "Apr '26", portfolio: 1172000, benchmark: 1102000 },
  { date: "May '26", portfolio: 1230000, benchmark: 1135000 },
  { date: "Jun '26", portfolio: 1248650, benchmark: 1150200 },
];

function getSlice(tf: Timeframe): DataPoint[] {
  switch (tf) {
    case "1M": return ALL_DATA.slice(-2);
    case "3M": return ALL_DATA.slice(-4);
    case "6M": return ALL_DATA.slice(-7);
    case "1Y": return ALL_DATA.slice(-13);
    case "ALL": default: return ALL_DATA;
  }
}

function fmtDollar(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(3)}M`;
  return `$${(n / 1000).toFixed(0)}K`;
}

export function PortfolioGrowthChart() {
  const [timeframe, setTimeframe] = useState<Timeframe>("1Y");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const data = getSlice(timeframe);

  const W = 800, H = 320;
  const pL = 72, pR = 24, pT = 24, pB = 44;
  const chartW = W - pL - pR;
  const chartH = H - pT - pB;

  const allVals = data.flatMap((d) => [d.portfolio, d.benchmark]);
  const maxV = Math.max(...allVals);
  const minV = Math.min(...allVals);
  const range = maxV - minV || 1;

  const getX = (i: number) => pL + (i / Math.max(data.length - 1, 1)) * chartW;
  const getY = (v: number) => pT + (1 - (v - minV) / range) * chartH;

  const pPts = data.map((d, i) => `${getX(i)},${getY(d.portfolio)}`).join(" ");
  const bPts = data.map((d, i) => `${getX(i)},${getY(d.benchmark)}`).join(" ");
  const areaFill = `${getX(0)},${H - pB} ${pPts} ${getX(data.length - 1)},${H - pB}`;

  const yLines = [0, 0.25, 0.5, 0.75, 1].map((r) => ({
    y: pT + r * chartH,
    v: maxV - r * range,
  }));

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - pL;
    const pct = Math.min(Math.max(relX / chartW, 0), 1);
    setHoverIdx(Math.round(pct * (data.length - 1)));
  };

  const portfolioReturn = data.length > 1
    ? ((data[data.length - 1].portfolio - data[0].portfolio) / data[0].portfolio * 100).toFixed(2)
    : "0.00";
  const benchmarkReturn = data.length > 1
    ? ((data[data.length - 1].benchmark - data[0].benchmark) / data[0].benchmark * 100).toFixed(2)
    : "0.00";

  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-foreground">Portfolio Growth</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Total portfolio value vs S&P 500 benchmark
          </p>
          <div className="flex items-center gap-4 mt-2">
            <span className="text-sm font-bold text-emerald-500">
              Portfolio: +{portfolioReturn}%
            </span>
            <span className="text-sm font-semibold text-slate-400">
              S&P 500: +{benchmarkReturn}%
            </span>
          </div>
        </div>
        <div className="flex bg-accent/40 border border-border/50 p-1 rounded-xl w-fit shrink-0">
          {(["1M", "3M", "6M", "1Y", "ALL"] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              onClick={() => { setTimeframe(tf); setHoverIdx(null); }}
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

      {/* Chart */}
      <div className="relative w-full" style={{ height: H }}>
        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverIdx(null)}
          className="overflow-visible"
        >
          <defs>
            <linearGradient id="perfGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid */}
          {yLines.map((line, i) => (
            <g key={i}>
              <line x1={pL} y1={line.y} x2={W - pR} y2={line.y}
                stroke="currentColor" className="text-border/40" strokeWidth="1" strokeDasharray="4 4" />
              <text x={pL - 8} y={line.y + 4} textAnchor="end"
                className="fill-current text-muted-foreground" fontSize="10" fontWeight="600">
                {fmtDollar(line.v)}
              </text>
            </g>
          ))}

          {/* X-axis labels */}
          {data.map((d, i) => {
            if (data.length <= 6 || i === 0 || i === data.length - 1 || i % Math.ceil(data.length / 5) === 0) {
              return (
                <text key={i} x={getX(i)} y={H - 10} textAnchor="middle"
                  className="fill-current text-muted-foreground" fontSize="10" fontWeight="600">
                  {d.date}
                </text>
              );
            }
            return null;
          })}

          {/* Area fill */}
          <polygon fill="url(#perfGrad)" points={areaFill} />

          {/* Benchmark dashed line */}
          <polyline fill="none" stroke="#94a3b8" strokeWidth="1.5"
            strokeDasharray="5 3" points={bPts} className="opacity-70" />

          {/* Portfolio main line */}
          <polyline fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round" points={pPts} />

          {/* Hover elements */}
          {hoverIdx !== null && hoverIdx < data.length && (
            <g>
              <line x1={getX(hoverIdx)} y1={pT} x2={getX(hoverIdx)} y2={H - pB}
                stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx={getX(hoverIdx)} cy={getY(data[hoverIdx].portfolio)}
                r="5" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth="2.5" />
              <circle cx={getX(hoverIdx)} cy={getY(data[hoverIdx].benchmark)}
                r="4" fill="hsl(var(--background))" stroke="#94a3b8" strokeWidth="2" />
            </g>
          )}
        </svg>

        {/* Tooltip */}
        {hoverIdx !== null && hoverIdx < data.length && (
          <div
            className="absolute pointer-events-none z-20 min-w-[160px] rounded-xl border border-border bg-card shadow-xl p-3 text-xs"
            style={{
              left: `${((getX(hoverIdx)) / W) * 100}%`,
              top: "10px",
              transform: hoverIdx > data.length * 0.6 ? "translateX(-110%)" : "translateX(10px)",
            }}
          >
            <p className="font-bold text-muted-foreground mb-2">{data[hoverIdx].date}</p>
            <div className="space-y-1">
              <div className="flex justify-between gap-4">
                <span className="text-foreground">Portfolio</span>
                <span className="font-bold text-primary">{fmtDollar(data[hoverIdx].portfolio)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">S&P 500</span>
                <span className="font-semibold text-slate-400">{fmtDollar(data[hoverIdx].benchmark)}</span>
              </div>
              <div className="flex justify-between gap-4 pt-1 border-t border-border">
                <span className="text-muted-foreground">Alpha</span>
                <span className="font-bold text-emerald-500">
                  +{fmtDollar(data[hoverIdx].portfolio - data[hoverIdx].benchmark)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-2 text-xs font-semibold">
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 bg-primary rounded" />
          <span className="text-foreground">Portfolio</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 border-t-2 border-dashed border-slate-400 rounded" />
          <span className="text-muted-foreground">S&P 500</span>
        </div>
      </div>
    </div>
  );
}
