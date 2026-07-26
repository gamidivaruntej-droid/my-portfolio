"use client";

import React, { useRef, useState } from "react";

const drawdownData = [
  { date: "Jun '25", dd: 0.00 },
  { date: "Jul '25", dd: -1.20 },
  { date: "Aug '25", dd: -4.80 },
  { date: "Sep '25", dd: -2.10 },
  { date: "Oct '25", dd: -0.60 },
  { date: "Nov '25", dd: 0.00 },
  { date: "Dec '25", dd: 0.00 },
  { date: "Jan '26", dd: -3.50 },
  { date: "Feb '26", dd: -1.20 },
  { date: "Mar '26", dd: 0.00 },
  { date: "Apr '26", dd: -3.10 },
  { date: "May '26", dd: 0.00 },
  { date: "Jun '26", dd: 0.00 },
];

export function DrawdownChart() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const W = 700, H = 200;
  const pL = 56, pR = 16, pT = 16, pB = 36;
  const chartW = W - pL - pR;
  const chartH = H - pT - pB;

  const minDD = Math.min(...drawdownData.map((d) => d.dd));
  const range = Math.abs(minDD) || 1;

  const getX = (i: number) => pL + (i / (drawdownData.length - 1)) * chartW;
  // dd=0 is at top of chart area
  const getY = (dd: number) => pT + (Math.abs(dd) / range) * chartH;

  const polyPts = drawdownData.map((d, i) => `${getX(i)},${getY(d.dd)}`).join(" ");
  const areaPts = `${getX(0)},${pT} ${polyPts} ${getX(drawdownData.length - 1)},${pT}`;

  const yLines = [0, 25, 50, 75, 100].map((pct) => ({
    y: pT + (pct / 100) * chartH,
    val: -((pct / 100) * range),
  }));

  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-foreground">Drawdown History</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Portfolio decline from previous peak · Max drawdown:{" "}
          <span className="text-rose-500 font-bold">{Math.min(...drawdownData.map(d => d.dd)).toFixed(2)}%</span>
        </p>
      </div>

      <div className="relative" style={{ height: H }}>
        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          onMouseMove={(e) => {
            if (!svgRef.current) return;
            const rect = svgRef.current.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * W - pL;
            const pct = Math.min(Math.max(relX / chartW, 0), 1);
            setHoverIdx(Math.round(pct * (drawdownData.length - 1)));
          }}
          onMouseLeave={() => setHoverIdx(null)}
          className="overflow-visible"
        >
          <defs>
            <linearGradient id="ddGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {yLines.map((l, i) => (
            <g key={i}>
              <line x1={pL} y1={l.y} x2={W - pR} y2={l.y}
                stroke="currentColor" className="text-border/40" strokeWidth="1" strokeDasharray="4 4" />
              <text x={pL - 6} y={l.y + 4} textAnchor="end" fontSize="9" fontWeight="600"
                className="fill-current text-muted-foreground">
                {l.val.toFixed(1)}%
              </text>
            </g>
          ))}

          {/* Zero baseline */}
          <line x1={pL} y1={pT} x2={W - pR} y2={pT}
            stroke="hsl(var(--border))" strokeWidth="1.5" />

          {/* X labels */}
          {drawdownData.map((d, i) => {
            if (i === 0 || i === drawdownData.length - 1 || i % 3 === 0) {
              return (
                <text key={i} x={getX(i)} y={H - 8} textAnchor="middle"
                  fontSize="9" fontWeight="600" className="fill-current text-muted-foreground">
                  {d.date}
                </text>
              );
            }
            return null;
          })}

          {/* Area fill */}
          <polygon fill="url(#ddGrad)" points={areaPts} />

          {/* Line */}
          <polyline fill="none" stroke="#ef4444" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" points={polyPts} />

          {/* Hover */}
          {hoverIdx !== null && hoverIdx < drawdownData.length && (
            <g>
              <line x1={getX(hoverIdx)} y1={pT} x2={getX(hoverIdx)} y2={H - pB}
                stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx={getX(hoverIdx)} cy={getY(drawdownData[hoverIdx].dd)}
                r="4.5" fill="hsl(var(--background))" stroke="#ef4444" strokeWidth="2.5" />
            </g>
          )}
        </svg>

        {/* Tooltip */}
        {hoverIdx !== null && hoverIdx < drawdownData.length && (
          <div
            className="absolute pointer-events-none z-20 rounded-xl border border-border bg-card shadow-xl p-3 text-xs min-w-[130px]"
            style={{
              left: `${((getX(hoverIdx)) / W) * 100}%`,
              top: "10px",
              transform: hoverIdx > drawdownData.length * 0.65 ? "translateX(-110%)" : "translateX(10px)",
            }}
          >
            <p className="font-bold text-muted-foreground mb-1">{drawdownData[hoverIdx].date}</p>
            <p className={`font-bold text-sm ${drawdownData[hoverIdx].dd < 0 ? "text-rose-500" : "text-emerald-500"}`}>
              {drawdownData[hoverIdx].dd.toFixed(2)}%
            </p>
            <p className="text-muted-foreground text-[10px] mt-0.5">
              {drawdownData[hoverIdx].dd === 0 ? "At peak" : "Below peak"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
