"use client";

import React from "react";

interface SectorAttribution {
  sector: string;
  wPort: number;  // Portfolio Weight (%)
  wBench: number; // Benchmark Weight (%)
  rPort: number;  // Portfolio Return (%)
  rBench: number; // Benchmark Return (%)
}

const sectorData: SectorAttribution[] = [
  { sector: "Technology", wPort: 45, wBench: 30, rPort: 18.2, rBench: 12.4 },
  { sector: "Financials", wPort: 10, wBench: 15, rPort: 6.4, rBench: 8.2 },
  { sector: "Healthcare", wPort: 12, wBench: 15, rPort: 11.5, rBench: 9.1 },
  { sector: "Consumer Discretionary", wPort: 15, wBench: 12, rPort: 14.8, rBench: 10.5 },
  { sector: "Fixed Income", wPort: 13, wBench: 23, rPort: 4.1, rBench: 3.2 },
  { sector: "Cash Equivalents", wPort: 5, wBench: 5, rPort: 2.1, rBench: 2.0 },
];

export default function AttributionPage() {
  // Total Portfolio Return
  const totalRPort = sectorData.reduce((acc, curr) => acc + (curr.wPort / 100) * curr.rPort, 0);
  // Total Benchmark Return
  const totalRBench = sectorData.reduce((acc, curr) => acc + (curr.wBench / 100) * curr.rBench, 0);
  // Total Active Return
  const activeReturn = totalRPort - totalRBench;

  // Calculate Brinson attribution components
  // Allocation Effect = (Wp - Wb) * (Rb - TotalRb)
  // Selection Effect = Wb * (Rp - Rb)
  // Interaction Effect = (Wp - Wb) * (Rp - Rb)
  const attributionData = sectorData.map((s) => {
    const wp = s.wPort / 100;
    const wb = s.wBench / 100;
    const rp = s.rPort / 100;
    const rb = s.rBench / 100;
    const totalRb = totalRBench / 100;

    const allocation = (wp - wb) * (rb - totalRb) * 100;
    const selection = wb * (rp - rb) * 100;
    const interaction = (wp - wb) * (rp - rb) * 100;
    const total = allocation + selection + interaction;

    return {
      ...s,
      allocation,
      selection,
      interaction,
      total,
    };
  });

  const totalAllocation = attributionData.reduce((acc, curr) => acc + curr.allocation, 0);
  const totalSelection = attributionData.reduce((acc, curr) => acc + curr.selection, 0);
  const totalInteraction = attributionData.reduce((acc, curr) => acc + curr.interaction, 0);

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-md p-6 shadow-sm">
        <h2 className="text-xl font-black text-foreground">Attribution Analysis (Brinson Model)</h2>
        <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
          Attribute active performance against the S&P 500 benchmark. Under the Brinson-Fachler model, excess active return is decomposed into 
          **Allocation Effect** (strategic asset weighting), **Selection Effect** (asset selection efficiency), and **Interaction Effect** (combined impact).
        </p>
      </div>

      {/* Summary Alpha Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="p-5 rounded-2xl border border-primary/20 bg-primary/5 shadow-sm">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Total Active Return (Alpha)</span>
          <h3 className="text-2xl font-black text-primary mt-1">+{activeReturn.toFixed(2)}%</h3>
          <p className="text-[10px] text-muted-foreground mt-1">Outperformance vs Benchmark</p>
        </div>
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Allocation Effect</span>
          <h3 className="text-2xl font-black text-foreground mt-1">
            {totalAllocation >= 0 ? "+" : ""}{totalAllocation.toFixed(2)}%
          </h3>
          <p className="text-[10px] text-muted-foreground mt-1">Value added from sector weights</p>
        </div>
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Selection Effect</span>
          <h3 className="text-2xl font-black text-foreground mt-1">
            {totalSelection >= 0 ? "+" : ""}{totalSelection.toFixed(2)}%
          </h3>
          <p className="text-[10px] text-muted-foreground mt-1">Value added from asset selection</p>
        </div>
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Interaction Effect</span>
          <h3 className="text-2xl font-black text-foreground mt-1">
            {totalInteraction >= 0 ? "+" : ""}{totalInteraction.toFixed(2)}%
          </h3>
          <p className="text-[10px] text-muted-foreground mt-1">Combined weighting & selection effect</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table representation */}
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-sm overflow-x-auto">
          <h3 className="text-sm font-bold text-foreground mb-4">Brinson Attribution Model Table</h3>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border text-muted-foreground font-bold h-10">
                <th className="py-2">Sector</th>
                <th className="py-2 text-right">Port. Wt</th>
                <th className="py-2 text-right">Bench. Wt</th>
                <th className="py-2 text-right">Port. Ret</th>
                <th className="py-2 text-right">Bench. Ret</th>
                <th className="py-2 text-right text-primary">Alloc. Effect</th>
                <th className="py-2 text-right text-primary">Select. Effect</th>
                <th className="py-2 text-right font-extrabold text-foreground">Total Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40 font-semibold text-foreground">
              {attributionData.map((row) => (
                <tr key={row.sector} className="h-11 hover:bg-accent/10">
                  <td className="py-2 font-bold">{row.sector}</td>
                  <td className="py-2 text-right">{row.wPort}%</td>
                  <td className="py-2 text-right">{row.wBench}%</td>
                  <td className="py-2 text-right">{row.rPort}%</td>
                  <td className="py-2 text-right">{row.rBench}%</td>
                  <td className={`py-2 text-right ${row.allocation >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                    {row.allocation >= 0 ? "+" : ""}{row.allocation.toFixed(2)}%
                  </td>
                  <td className={`py-2 text-right ${row.selection >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                    {row.selection >= 0 ? "+" : ""}{row.selection.toFixed(2)}%
                  </td>
                  <td className={`py-2 text-right font-black ${row.total >= 0 ? "text-primary" : "text-rose-500"}`}>
                    {row.total >= 0 ? "+" : ""}{row.total.toFixed(2)}%
                  </td>
                </tr>
              ))}
              <tr className="h-12 border-t border-border font-black text-foreground bg-accent/25">
                <td className="py-3 font-extrabold text-sm">Total Summary</td>
                <td className="py-3 text-right">100%</td>
                <td className="py-3 text-right">100%</td>
                <td className="py-3 text-right">{totalRPort.toFixed(2)}%</td>
                <td className="py-3 text-right">{totalRBench.toFixed(2)}%</td>
                <td className={`py-3 text-right ${totalAllocation >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                  {totalAllocation >= 0 ? "+" : ""}{totalAllocation.toFixed(2)}%
                </td>
                <td className={`py-3 text-right ${totalSelection >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                  {totalSelection >= 0 ? "+" : ""}{totalSelection.toFixed(2)}%
                </td>
                <td className="py-3 text-right text-primary text-sm font-black">
                  +{activeReturn.toFixed(2)}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Bar chart representation */}
        <div className="lg:col-span-1 rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-foreground">Sector Attribution Chart</h3>
            <p className="text-[10px] text-muted-foreground mt-0.5 mb-6">
              Compare allocation & selection impact per industry sector
            </p>
          </div>

          <div className="flex-1 flex flex-col gap-5 justify-center">
            {attributionData.map((item) => {
              const combinedEffect = item.allocation + item.selection;
              const isPositive = combinedEffect >= 0;

              return (
                <div key={item.sector} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-foreground truncate max-w-[120px]">{item.sector}</span>
                    <span className={`font-black ${isPositive ? "text-emerald-500" : "text-rose-500"}`}>
                      {isPositive ? "+" : ""}{combinedEffect.toFixed(2)}%
                    </span>
                  </div>

                  {/* Dual Bar Representation */}
                  <div className="space-y-1">
                    {/* Allocation Bar */}
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] text-muted-foreground w-10 font-bold">Alloc:</span>
                      <div className="flex-1 h-2 bg-accent/40 rounded-full overflow-hidden relative">
                        <div
                          className={`absolute top-0 bottom-0 rounded-full ${item.allocation >= 0 ? "bg-emerald-500" : "bg-rose-500"}`}
                          style={{
                            width: `${Math.min(Math.abs(item.allocation) * 40, 100)}%`,
                            left: "0",
                          }}
                        />
                      </div>
                    </div>

                    {/* Selection Bar */}
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] text-muted-foreground w-10 font-bold">Select:</span>
                      <div className="flex-1 h-2 bg-accent/40 rounded-full overflow-hidden relative">
                        <div
                          className={`absolute top-0 bottom-0 rounded-full ${item.selection >= 0 ? "bg-indigo-500" : "bg-rose-500"}`}
                          style={{
                            width: `${Math.min(Math.abs(item.selection) * 40, 100)}%`,
                            left: "0",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center gap-4 text-[9px] font-bold mt-6 pt-3 border-t border-border/40">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2 bg-emerald-500 rounded" />
              <span className="text-muted-foreground">Allocation</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2 bg-indigo-500 rounded" />
              <span className="text-muted-foreground">Selection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
