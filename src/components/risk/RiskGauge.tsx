"use client";

import React from "react";

interface Props {
  score: number; // 0-100
  label?: string;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const s = polarToCartesian(cx, cy, r, startDeg);
  const e = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${largeArc} 1 ${e.x} ${e.y}`;
}

export function RiskGauge({ score, label = "Risk Score" }: Props) {
  const clamped = Math.min(Math.max(score, 0), 100);
  // Gauge goes from 135° to 405° (270° arc)
  const startDeg = 135;
  const totalArc = 270;
  const endDeg = startDeg + (clamped / 100) * totalArc;

  const cx = 120, cy = 110, r = 80;
  const trackPath = arcPath(cx, cy, r, startDeg, startDeg + totalArc);
  const fillPath = arcPath(cx, cy, r, startDeg, endDeg);

  // Needle
  const needleAngle = startDeg + (clamped / 100) * totalArc;
  const needleTip = polarToCartesian(cx, cy, r - 10, needleAngle);

  // Color based on score
  let color = "#10b981"; // green
  let riskLabel = "Low";
  if (clamped > 70) { color = "#ef4444"; riskLabel = "High"; }
  else if (clamped > 45) { color = "#f59e0b"; riskLabel = "Medium"; }

  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm flex flex-col items-center">
      <h3 className="text-lg font-bold text-foreground mb-1">{label}</h3>
      <p className="text-xs text-muted-foreground mb-4 text-center">
        Composite portfolio risk assessment
      </p>

      <svg width={240} height={160} viewBox="0 0 240 160">
        {/* Track */}
        <path d={trackPath} fill="none" stroke="hsl(var(--muted))" strokeWidth={16} strokeLinecap="round" />

        {/* Colored arc segments (background gradient zones) */}
        <path d={arcPath(cx, cy, r, startDeg, startDeg + 90)} fill="none" stroke="#10b98133" strokeWidth={16} strokeLinecap="round" />
        <path d={arcPath(cx, cy, r, startDeg + 90, startDeg + 180)} fill="none" stroke="#f59e0b33" strokeWidth={16} strokeLinecap="round" />
        <path d={arcPath(cx, cy, r, startDeg + 180, startDeg + 270)} fill="none" stroke="#ef444433" strokeWidth={16} strokeLinecap="round" />

        {/* Active fill */}
        <path d={fillPath} fill="none" stroke={color} strokeWidth={16} strokeLinecap="round" />

        {/* Needle */}
        <line x1={cx} y1={cy} x2={needleTip.x} y2={needleTip.y}
          stroke="hsl(var(--foreground))" strokeWidth={2.5} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={6} fill="hsl(var(--foreground))" />
        <circle cx={cx} cy={cy} r={3} fill="hsl(var(--background))" />

        {/* Score text */}
        <text x={cx} y={cy + 30} textAnchor="middle" fontSize={28} fontWeight={800} fill={color}>
          {clamped}
        </text>
        <text x={cx} y={cy + 48} textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor" className="fill-current" opacity={0.5}>
          out of 100
        </text>

        {/* Zone labels */}
        <text x={44} y={148} textAnchor="middle" fontSize={9} fontWeight={700} fill="#10b981">LOW</text>
        <text x={120} y={40} textAnchor="middle" fontSize={9} fontWeight={700} fill="#f59e0b">MED</text>
        <text x={196} y={148} textAnchor="middle" fontSize={9} fontWeight={700} fill="#ef4444">HIGH</text>
      </svg>

      {/* Risk label badge */}
      <span className={`px-4 py-1.5 rounded-full text-sm font-bold mt-2 ${
        clamped > 70 ? "bg-rose-500/10 text-rose-500 border border-rose-500/20"
        : clamped > 45 ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
        : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
      }`}>
        {riskLabel} Risk
      </span>
    </div>
  );
}
