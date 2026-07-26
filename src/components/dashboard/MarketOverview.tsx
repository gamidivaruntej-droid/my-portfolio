"use client";

import React, { useState, useEffect } from "react";

interface IndexItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  category: "Index" | "Commodity" | "Crypto";
}

const initialIndices: IndexItem[] = [
  { symbol: "^GSPC", name: "S&P 500", price: 5431.60, change: 48.20, changePercent: 0.90, category: "Index" },
  { symbol: "^IXIC", name: "NASDAQ Composite", price: 17688.90, change: 242.10, changePercent: 1.39, category: "Index" },
  { symbol: "^DJI", name: "Dow Jones Industrial", price: 38747.40, change: -57.80, changePercent: -0.15, category: "Index" },
  { symbol: "GC=F", name: "Gold", price: 2332.80, change: 18.50, changePercent: 0.80, category: "Commodity" },
  { symbol: "CL=F", name: "Crude Oil", price: 80.25, change: 1.15, changePercent: 1.45, category: "Commodity" },
  { symbol: "BTC-USD", name: "Bitcoin", price: 65200.00, change: 2710.00, changePercent: 4.35, category: "Crypto" },
];

export function MarketOverview() {
  const [indices, setIndices] = useState<IndexItem[]>(initialIndices);
  const [tickIndex, setTickIndex] = useState<number | null>(null);
  const [tickDirection, setTickDirection] = useState<"up" | "down" | null>(null);

  // Live ticking simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random index to update
      const targetIdx = Math.floor(Math.random() * indices.length);
      const isUp = Math.random() > 0.45; // slightly positive bias
      const percentageChange = (Math.random() * 0.08) / 100; // tiny change

      setIndices((prev) =>
        prev.map((item, idx) => {
          if (idx !== targetIdx) return item;
          
          // Apply change
          const delta = item.price * percentageChange * (isUp ? 1 : -1);
          const nextPrice = item.price + delta;
          const nextChange = item.change + delta;
          const nextPercent = (nextChange / (nextPrice - nextChange)) * 100;

          return {
            ...item,
            price: nextPrice,
            change: nextChange,
            changePercent: nextPercent,
          };
        })
      );

      // Highlight the updated element
      setTickIndex(targetIdx);
      setTickDirection(isUp ? "up" : "down");

      // Reset highlight after 800ms
      const timeout = setTimeout(() => {
        setTickIndex(null);
        setTickDirection(null);
      }, 800);

      return () => clearTimeout(timeout);
    }, 3500);

    return () => clearInterval(interval);
  }, [indices.length]);

  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-foreground">Market Snapshot</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Key global indices, commodities, and digital asset tracking
          </p>
        </div>
        
        {/* Pulse indicator */}
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {indices.map((idx, index) => {
          const isPositive = idx.changePercent >= 0;
          const isTicked = tickIndex === index;
          
          let highlightClass = "border-border/60 hover:border-border";
          if (isTicked) {
            highlightClass = tickDirection === "up" 
              ? "border-emerald-500 bg-emerald-500/5 shadow-md shadow-emerald-500/5 scale-102"
              : "border-rose-500 bg-rose-500/5 shadow-md shadow-rose-500/5 scale-102";
          }

          return (
            <div
              key={idx.symbol}
              className={`flex flex-col gap-2 rounded-xl border p-4 transition-all duration-300 bg-background/40 cursor-default select-none ${highlightClass}`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  {idx.category}
                </span>
                <span className="text-xs font-semibold text-muted-foreground">{idx.symbol}</span>
              </div>
              
              <div className="mt-1">
                <h4 className="text-xs font-bold text-foreground truncate">{idx.name}</h4>
                <p className="text-lg font-extrabold tracking-tight text-foreground mt-0.5">
                  {idx.price.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={`inline-flex items-center text-xs font-bold ${
                    isPositive ? "text-emerald-500" : "text-rose-500"
                  }`}
                >
                  {isPositive ? "▲" : "▼"}{" "}
                  {Math.abs(idx.changePercent).toFixed(2)}%
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {isPositive ? "+" : ""}
                  {idx.change.toFixed(1)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
