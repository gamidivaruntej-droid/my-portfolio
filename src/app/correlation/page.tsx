"use client";

import React, { useState } from "react";

// Predefined set of assets with mock correlation data
const assetsList = ["AAPL", "MSFT", "NVDA", "GOOGL", "BTC", "BND", "GLD", "SPY"];

const correlationMatrix: Record<string, Record<string, number>> = {
  AAPL: { AAPL: 1.0, MSFT: 0.72, NVDA: 0.61, GOOGL: 0.68, BTC: 0.28, BND: -0.12, GLD: 0.05, SPY: 0.85 },
  MSFT: { AAPL: 0.72, MSFT: 1.0, NVDA: 0.68, GOOGL: 0.75, BTC: 0.31, BND: -0.15, GLD: 0.02, SPY: 0.88 },
  NVDA: { AAPL: 0.61, MSFT: 0.68, NVDA: 1.0, GOOGL: 0.64, BTC: 0.35, BND: -0.18, GLD: -0.05, SPY: 0.82 },
  GOOGL: { AAPL: 0.68, MSFT: 0.75, NVDA: 0.64, GOOGL: 1.0, BTC: 0.29, BND: -0.08, GLD: 0.04, SPY: 0.81 },
  BTC: { AAPL: 0.28, MSFT: 0.31, NVDA: 0.35, GOOGL: 0.29, BTC: 1.0, BND: -0.25, GLD: 0.12, SPY: 0.42 },
  BND: { AAPL: -0.12, MSFT: -0.15, NVDA: -0.18, GOOGL: -0.08, BTC: -0.25, BND: 1.0, GLD: 0.28, SPY: -0.05 },
  GLD: { AAPL: 0.05, MSFT: 0.02, NVDA: -0.05, GOOGL: 0.04, BTC: 0.12, BND: 0.28, GLD: 1.0, SPY: 0.08 },
  SPY: { AAPL: 0.85, MSFT: 0.88, NVDA: 0.82, GOOGL: 0.81, BTC: 0.42, BND: -0.05, GLD: 0.08, SPY: 1.0 },
};

export default function CorrelationPage() {
  const [selectedAssets, setSelectedAssets] = useState<string[]>(assetsList);
  const [hoveredCell, setHoveredCell] = useState<{ x: string; y: string; val: number } | null>(null);

  const toggleAsset = (asset: string) => {
    if (selectedAssets.includes(asset)) {
      if (selectedAssets.length > 2) {
        setSelectedAssets(selectedAssets.filter((a) => a !== asset));
      } else {
        alert("You must keep at least 2 assets in the matrix.");
      }
    } else {
      setSelectedAssets([...selectedAssets, asset]);
    }
  };

  // Color helper based on correlation value
  const getCellColor = (val: number) => {
    if (val === 1.0) return "bg-primary text-primary-foreground";
    
    // Positive correlation (deep indigo/violet)
    if (val > 0) {
      if (val > 0.7) return "bg-indigo-600/90 text-white";
      if (val > 0.5) return "bg-indigo-500/70 text-white";
      if (val > 0.3) return "bg-indigo-400/50 text-foreground";
      return "bg-indigo-300/30 text-foreground";
    }
    
    // Negative correlation (deep rose/orange)
    if (val < 0) {
      if (val < -0.2) return "bg-rose-500/60 text-white";
      return "bg-rose-400/30 text-foreground";
    }

    return "bg-muted text-muted-foreground";
  };

  // Find extreme pairs from selected matrix
  const getStatPairs = () => {
    let maxVal = -2;
    let minVal = 2;
    let maxPair = "";
    let minPair = "";

    for (let i = 0; i < selectedAssets.length; i++) {
      for (let j = i + 1; j < selectedAssets.length; j++) {
        const a1 = selectedAssets[i];
        const a2 = selectedAssets[j];
        const val = correlationMatrix[a1]?.[a2] ?? 0;

        if (val > maxVal) {
          maxVal = val;
          maxPair = `${a1} & ${a2}`;
        }
        if (val < minVal) {
          minVal = val;
          minPair = `${a1} & ${a2}`;
        }
      }
    }

    return { maxPair, maxVal, minPair, minVal };
  };

  const stats = getStatPairs();

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-md p-6 shadow-sm">
        <h2 className="text-xl font-black text-foreground">Portfolio Correlation Analytics</h2>
        <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
          Analyze historical co-movements and statistical relationships between your assets and indices. 
          A correlation coefficient near **1.0** indicates assets move together, while a value near **-1.0** indicates inverse movement, aiding portfolio diversification.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left column: asset selection and statistics */}
        <div className="lg:col-span-1 space-y-6">
          {/* Asset checklist */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-4 border-b border-border/40 pb-2">
              Select Assets
            </h3>
            <div className="flex flex-col gap-2.5">
              {assetsList.map((asset) => {
                const isChecked = selectedAssets.includes(asset);
                return (
                  <label
                    key={asset}
                    className="flex items-center gap-3 text-xs font-semibold text-foreground cursor-pointer hover:bg-accent/40 p-2 rounded-lg transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleAsset(asset)}
                      className="rounded text-primary border-border focus:ring-primary w-4.5 h-4.5"
                    />
                    <div className="flex flex-col">
                      <span>{asset}</span>
                      <span className="text-[9px] text-muted-foreground font-medium">
                        {asset === "AAPL" && "Apple Inc."}
                        {asset === "MSFT" && "Microsoft Corp."}
                        {asset === "NVDA" && "NVIDIA Corp."}
                        {asset === "GOOGL" && "Alphabet Inc."}
                        {asset === "BTC" && "Bitcoin"}
                        {asset === "BND" && "Vanguard Bond ETF"}
                        {asset === "GLD" && "SPDR Gold Shares"}
                        {asset === "SPY" && "S&P 500 ETF Trust"}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Quick Analytics Summary */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider border-b border-border/40 pb-2">
              Correlation Insights
            </h3>
            
            {stats.maxPair && (
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Highest Co-movement</span>
                <p className="text-sm font-black text-foreground">{stats.maxPair}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-indigo-500">+{stats.maxVal.toFixed(2)}</span>
                  <span className="text-[10px] text-muted-foreground">Strong positive relationship</span>
                </div>
              </div>
            )}

            {stats.minPair && (
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Strongest Diversifier</span>
                <p className="text-sm font-black text-foreground">{stats.minPair}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-rose-500">{stats.minVal.toFixed(2)}</span>
                  <span className="text-[10px] text-muted-foreground">Negative/hedging relationship</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Heat map grid */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm overflow-x-auto">
            <h3 className="text-sm font-bold text-foreground mb-6">Asset Correlation Matrix</h3>

            <div className="min-w-[500px] flex flex-col">
              {/* Matrix Header Row */}
              <div className="flex items-center h-10 border-b border-border/60">
                <div className="w-20 font-bold text-[10px] text-muted-foreground uppercase" />
                {selectedAssets.map((asset) => (
                  <div
                    key={asset}
                    className="flex-1 text-center font-bold text-[10px] text-muted-foreground uppercase tracking-wider"
                  >
                    {asset}
                  </div>
                ))}
              </div>

              {/* Matrix Rows */}
              <div className="flex flex-col mt-2 gap-1.5">
                {selectedAssets.map((rowAsset) => (
                  <div key={rowAsset} className="flex items-center h-12">
                    {/* Left label */}
                    <div className="w-20 font-bold text-xs text-foreground uppercase tracking-wider">
                      {rowAsset}
                    </div>

                    {/* Matrix Cells */}
                    <div className="flex-1 flex gap-1.5 h-full">
                      {selectedAssets.map((colAsset) => {
                        const val = correlationMatrix[rowAsset]?.[colAsset] ?? 0;
                        const isHovered = hoveredCell?.x === colAsset && hoveredCell?.y === rowAsset;

                        return (
                          <div
                            key={colAsset}
                            onMouseEnter={() => setHoveredCell({ x: colAsset, y: rowAsset, val })}
                            onMouseLeave={() => setHoveredCell(null)}
                            className={`flex-1 flex items-center justify-center rounded-xl text-xs font-black transition-all duration-200 cursor-default select-none border border-border/10 ${getCellColor(
                              val
                            )} ${isHovered ? "ring-2 ring-primary scale-102 z-10" : ""}`}
                          >
                            {val.toFixed(2)}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Matrix Tooltip Status */}
            <div className="mt-8 pt-4 border-t border-border/40 min-h-[40px] flex items-center justify-center">
              {hoveredCell ? (
                <p className="text-xs font-semibold text-foreground">
                  Correlation between <span className="text-primary font-extrabold">{hoveredCell.y}</span> and{" "}
                  <span className="text-primary font-extrabold">{hoveredCell.x}</span> is{" "}
                  <span className={`font-black ${hoveredCell.val > 0.4 ? "text-indigo-500" : hoveredCell.val < 0 ? "text-rose-500" : "text-muted-foreground"}`}>
                    {hoveredCell.val.toFixed(2)}
                  </span>
                </p>
              ) : (
                <p className="text-xs text-muted-foreground italic">Hover over any matrix cell to view detail descriptions.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
