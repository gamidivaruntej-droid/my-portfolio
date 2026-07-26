"use client";

import React from "react";
import { Holding } from "@/types";

interface Props {
  holding: Holding | null;
  onClose: () => void;
}

function fmt(n: number, dec = 2) {
  return n.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function MiniPriceChart({ data }: { data: { date: string; price: number }[] }) {
  if (!data || data.length < 2) return null;

  const width = 340;
  const height = 80;
  const padL = 4;
  const padR = 4;
  const padT = 8;
  const padB = 8;

  const prices = data.map((d) => d.price);
  const minP = Math.min(...prices);
  const maxP = Math.max(...prices);
  const range = maxP - minP || 1;

  const getX = (i: number) => padL + (i / (data.length - 1)) * (width - padL - padR);
  const getY = (p: number) => padT + (1 - (p - minP) / range) * (height - padT - padB);

  const pts = data.map((d, i) => `${getX(i)},${getY(d.price)}`).join(" ");
  const isUp = data[data.length - 1].price >= data[0].price;
  const color = isUp ? "#10b981" : "#ef4444";

  const areaFill = `${getX(0)},${height} ${pts} ${getX(data.length - 1)},${height}`;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-detail`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <polygon fill={`url(#grad-detail)`} points={areaFill} />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
}

function InfoRow({ label, value, valueClass = "" }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={`text-xs font-semibold text-right ${valueClass || "text-foreground"}`}>{value}</span>
    </div>
  );
}

export function HoldingDetailPanel({ holding, onClose }: Props) {
  if (!holding) return null;

  const totalPos = holding.unrealizedGainLoss >= 0;
  const dayPos = holding.dayChangePercentage >= 0;

  const priceHistory = holding.priceHistory ?? [];
  const histStart = priceHistory.length > 0 ? priceHistory[0].price : holding.avgPrice;
  const histEnd = priceHistory.length > 0 ? priceHistory[priceHistory.length - 1].price : holding.currentPrice;
  const chartUp = histEnd >= histStart;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      aria-modal="true"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-md h-full overflow-y-auto bg-card border-l border-border shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between p-6 bg-card/95 backdrop-blur-md border-b border-border">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-extrabold text-foreground tracking-tight">
                {holding.symbol}
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-primary/10 text-primary border border-primary/20 uppercase">
                {holding.assetClass}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{holding.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-200"
            aria-label="Close panel"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 p-6 space-y-6">
          {/* Price Hero */}
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-extrabold text-foreground tracking-tight">
                ${fmt(holding.currentPrice)}
              </p>
              <p
                className={`text-sm font-semibold mt-1 flex items-center gap-1 ${
                  dayPos ? "text-emerald-500" : "text-rose-500"
                }`}
              >
                {dayPos ? "▲" : "▼"} {dayPos ? "+" : ""}
                {fmt(holding.dayChange)} ({dayPos ? "+" : ""}
                {fmt(holding.dayChangePercentage)}%) Today
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">52W Range</p>
              <p className="text-xs font-semibold text-foreground mt-0.5">
                ${fmt(holding.fiftyTwoWeekLow ?? 0)} – ${fmt(holding.fiftyTwoWeekHigh ?? 0)}
              </p>
            </div>
          </div>

          {/* 52W range bar */}
          {holding.fiftyTwoWeekLow !== undefined && holding.fiftyTwoWeekHigh !== undefined && (
            <div className="space-y-1">
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden relative">
                <div
                  className="absolute h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-500"
                  style={{ width: "100%" }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-foreground shadow"
                  style={{
                    left: `${
                      ((holding.currentPrice - holding.fiftyTwoWeekLow) /
                        (holding.fiftyTwoWeekHigh - holding.fiftyTwoWeekLow)) *
                      100
                    }%`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>52W Low: ${fmt(holding.fiftyTwoWeekLow)}</span>
                <span>52W High: ${fmt(holding.fiftyTwoWeekHigh)}</span>
              </div>
            </div>
          )}

          {/* Mini Price Chart */}
          {priceHistory.length > 1 && (
            <div className="rounded-xl border border-border bg-background/40 overflow-hidden">
              <div className="px-4 pt-3 pb-1 flex justify-between items-center">
                <span className="text-xs font-semibold text-muted-foreground">30-Day Price</span>
                <span
                  className={`text-xs font-bold ${chartUp ? "text-emerald-500" : "text-rose-500"}`}
                >
                  {chartUp ? "+" : ""}
                  {(((histEnd - histStart) / histStart) * 100).toFixed(2)}%
                </span>
              </div>
              <MiniPriceChart data={priceHistory} />
            </div>
          )}

          {/* Position Summary */}
          <div className="rounded-xl border border-border bg-background/30 p-4 space-y-0">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Position Summary
            </h4>
            <InfoRow label="Quantity" value={holding.quantity.toLocaleString(undefined, { maximumFractionDigits: 4 })} />
            <InfoRow label="Average Cost" value={`$${fmt(holding.avgPrice)}`} />
            <InfoRow label="Current Price" value={`$${fmt(holding.currentPrice)}`} />
            <InfoRow label="Market Value" value={`$${fmt(holding.marketValue, 0)}`} />
            <InfoRow label="Cost Basis" value={`$${fmt(holding.costBasis, 0)}`} />
            <InfoRow
              label="Unrealized P&L"
              value={`${totalPos ? "+" : ""}$${fmt(holding.unrealizedGainLoss, 0)}`}
              valueClass={totalPos ? "text-emerald-500" : "text-rose-500"}
            />
            <InfoRow
              label="Return %"
              value={`${totalPos ? "+" : ""}${fmt(holding.unrealizedGainLossPercentage)}%`}
              valueClass={totalPos ? "text-emerald-500" : "text-rose-500"}
            />
          </div>

          {/* Portfolio Allocation */}
          <div className="rounded-xl border border-border bg-background/30 p-4 space-y-3">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Portfolio Allocation
            </h4>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-extrabold text-primary">
                {fmt(holding.allocationPercentage)}%
              </span>
              <span className="text-xs text-muted-foreground">of total portfolio</span>
            </div>
            <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-violet-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(holding.allocationPercentage * 4.5, 100)}%` }}
              />
            </div>
          </div>

          {/* Company & Fundamentals */}
          <div className="rounded-xl border border-border bg-background/30 p-4 space-y-0">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Fundamentals
            </h4>
            {holding.exchange && <InfoRow label="Exchange" value={holding.exchange} />}
            {holding.country && <InfoRow label="Country" value={holding.country} />}
            {holding.currency && <InfoRow label="Currency" value={holding.currency} />}
            {holding.marketCap && <InfoRow label="Market Cap" value={holding.marketCap} />}
            {holding.peRatio !== undefined && holding.peRatio !== null && (
              <InfoRow label="P/E Ratio" value={fmt(holding.peRatio)} />
            )}
            {holding.dividendYield !== undefined && (
              <InfoRow label="Dividend Yield" value={`${fmt(holding.dividendYield)}%`} />
            )}
          </div>

          {/* Sector / Description */}
          <div className="rounded-xl border border-border bg-background/30 p-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-accent border border-border text-foreground">
                {holding.sector}
              </span>
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-accent border border-border text-foreground">
                {holding.assetClass}
              </span>
            </div>
            {holding.description && (
              <p className="text-xs text-muted-foreground leading-relaxed">
                {holding.description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
