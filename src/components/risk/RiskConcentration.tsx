"use client";

import React from "react";

const concentrations = [
  { symbol: "NVDA", name: "NVIDIA Corp.",       weight: 21.03, riskContrib: 28.4, beta: 1.72 },
  { symbol: "AAPL", name: "Apple Inc.",          weight: 18.21, riskContrib: 14.8, beta: 1.18 },
  { symbol: "MSFT", name: "Microsoft Corp.",     weight: 16.84, riskContrib: 13.2, beta: 1.09 },
  { symbol: "BTC",  name: "Bitcoin",             weight: 9.66,  riskContrib: 18.6, beta: 1.95 },
  { symbol: "META", name: "Meta Platforms",      weight: 9.84,  riskContrib: 10.1, beta: 1.31 },
  { symbol: "AMZN", name: "Amazon.com Inc.",     weight: 8.91,  riskContrib: 8.3,  beta: 1.24 },
  { symbol: "BND",  name: "Vanguard Bond ETF",   weight: 14.50, riskContrib: 3.2,  beta: 0.05 },
  { symbol: "Other",name: "Remaining",           weight: 11.01, riskContrib: 3.4,  beta: 0.88 },
];

function fmt(n: number, d = 2) {
  return n.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
}

export function RiskConcentration() {
  const maxContrib = Math.max(...concentrations.map((c) => c.riskContrib));

  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-foreground">Risk Concentration</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Contribution of each position to overall portfolio risk
        </p>
      </div>

      <div className="space-y-3">
        {/* Header */}
        <div className="grid grid-cols-12 text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-1">
          <span className="col-span-3">Symbol</span>
          <span className="col-span-4">Risk Contribution</span>
          <span className="col-span-2 text-right">Weight</span>
          <span className="col-span-3 text-right">Beta</span>
        </div>

        {concentrations.map((c) => {
          const barPct = (c.riskContrib / maxContrib) * 100;
          const isHighRisk = c.beta > 1.4;
          const isLowRisk = c.beta < 0.3;

          return (
            <div key={c.symbol} className="grid grid-cols-12 items-center gap-2 px-1 py-2 rounded-lg hover:bg-accent/30 transition-colors duration-150">
              {/* Symbol */}
              <div className="col-span-3">
                <p className="text-xs font-bold text-foreground">{c.symbol}</p>
                <p className="text-[10px] text-muted-foreground truncate">{c.name}</p>
              </div>

              {/* Risk bar */}
              <div className="col-span-4">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isHighRisk ? "bg-rose-500" : isLowRisk ? "bg-blue-400" : "bg-primary"
                      }`}
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                  <span className={`text-[11px] font-bold w-10 text-right ${
                    isHighRisk ? "text-rose-500" : "text-foreground"
                  }`}>
                    {fmt(c.riskContrib)}%
                  </span>
                </div>
              </div>

              {/* Weight */}
              <div className="col-span-2 text-right text-xs font-semibold text-muted-foreground">
                {fmt(c.weight)}%
              </div>

              {/* Beta */}
              <div className="col-span-3 text-right">
                <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                  isHighRisk
                    ? "bg-rose-500/10 text-rose-500"
                    : isLowRisk
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-muted text-muted-foreground"
                }`}>
                  β {fmt(c.beta)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
