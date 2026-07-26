"use client";

import React, { useState, useMemo } from "react";
import { mockPortfolioData } from "@/mock/portfolioData";

type SortKey = "symbol" | "name" | "quantity" | "currentPrice" | "marketValue" | "dayChangePercentage" | "allocationPercentage";
type SortOrder = "asc" | "desc" | null;

export function HoldingsTable() {
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Trigger loading state simulation
  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      if (sortOrder === "asc") {
        setSortOrder("desc");
      } else if (sortOrder === "desc") {
        setSortKey(null);
        setSortOrder(null);
      } else {
        setSortOrder("asc");
      }
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sortedHoldings = useMemo(() => {
    const items = [...mockPortfolioData.holdings];
    if (!sortKey || !sortOrder) return items;

    return items.sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];

      if (typeof valA === "string" && typeof valB === "string") {
        return sortOrder === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      
      if (typeof valA === "number" && typeof valB === "number") {
        return sortOrder === "asc" ? valA - valB : valB - valA;
      }

      return 0;
    });
  }, [sortKey, sortOrder]);

  const SortIndicator = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) return <span className="text-muted-foreground/30 ml-1">⇅</span>;
    return sortOrder === "asc" ? (
      <span className="text-primary ml-1">▲</span>
    ) : (
      <span className="text-primary ml-1">▼</span>
    );
  };

  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-foreground">Top Holdings</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Asset components, real-time valuations, and portfolio weighting
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isLoading}
          className="p-2 border border-border rounded-xl hover:bg-accent hover:text-accent-foreground text-muted-foreground transition-all duration-200"
          aria-label="Refresh Data"
        >
          <svg
            className={`w-4 h-4 ${isLoading ? "animate-spin text-primary" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H17"
            />
          </svg>
        </button>
      </div>

      <div className="overflow-x-auto -mx-6">
        <div className="inline-block min-w-full align-middle px-6">
          <table className="min-w-full divide-y divide-border text-left text-xs">
            <thead>
              <tr className="text-muted-foreground uppercase font-bold tracking-wider select-none">
                <th
                  onClick={() => handleSort("symbol")}
                  className="py-3.5 pr-3 cursor-pointer hover:text-foreground transition-colors duration-150"
                >
                  Asset <SortIndicator column="symbol" />
                </th>
                <th
                  onClick={() => handleSort("quantity")}
                  className="py-3.5 px-3 text-right cursor-pointer hover:text-foreground transition-colors duration-150"
                >
                  Quantity <SortIndicator column="quantity" />
                </th>
                <th
                  onClick={() => handleSort("currentPrice")}
                  className="py-3.5 px-3 text-right cursor-pointer hover:text-foreground transition-colors duration-150"
                >
                  Price <SortIndicator column="currentPrice" />
                </th>
                <th
                  onClick={() => handleSort("dayChangePercentage")}
                  className="py-3.5 px-3 text-right cursor-pointer hover:text-foreground transition-colors duration-150"
                >
                  Day Change <SortIndicator column="dayChangePercentage" />
                </th>
                <th
                  onClick={() => handleSort("marketValue")}
                  className="py-3.5 px-3 text-right cursor-pointer hover:text-foreground transition-colors duration-150"
                >
                  Market Value <SortIndicator column="marketValue" />
                </th>
                <th
                  onClick={() => handleSort("allocationPercentage")}
                  className="py-3.5 pl-3 text-right cursor-pointer hover:text-foreground transition-colors duration-150"
                >
                  Weight <SortIndicator column="allocationPercentage" />
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {isLoading ? (
                // Table Loading Skeletons
                Array.from({ length: 5 }).map((_, idx) => (
                  <tr key={idx} className="animate-pulse">
                    <td className="py-4 pr-3">
                      <div className="h-4 bg-muted rounded w-20" />
                      <div className="h-3 bg-muted rounded w-32 mt-1.5" />
                    </td>
                    <td className="py-4 px-3 text-right">
                      <div className="h-4 bg-muted rounded w-12 ml-auto" />
                    </td>
                    <td className="py-4 px-3 text-right">
                      <div className="h-4 bg-muted rounded w-16 ml-auto" />
                    </td>
                    <td className="py-4 px-3 text-right">
                      <div className="h-4 bg-muted rounded w-14 ml-auto" />
                    </td>
                    <td className="py-4 px-3 text-right">
                      <div className="h-4 bg-muted rounded w-20 ml-auto" />
                    </td>
                    <td className="py-4 pl-3 text-right">
                      <div className="h-4 bg-muted rounded w-10 ml-auto" />
                    </td>
                  </tr>
                ))
              ) : (
                sortedHoldings.map((holding) => {
                  const isPositive = holding.dayChangePercentage >= 0;
                  return (
                    <tr
                      key={holding.id}
                      className="hover:bg-accent/35 transition-colors duration-150"
                    >
                      <td className="py-4 pr-3">
                        <div className="flex flex-col">
                          <span className="font-bold text-foreground text-sm flex items-center gap-1.5">
                            {holding.symbol}
                            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-muted text-muted-foreground uppercase">
                              {holding.assetClass}
                            </span>
                          </span>
                          <span className="text-muted-foreground text-xs">{holding.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-3 text-right font-medium text-foreground">
                        {holding.quantity.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                      </td>
                      <td className="py-4 px-3 text-right font-semibold text-foreground">
                        ${holding.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-4 px-3 text-right">
                        <span
                          className={`font-semibold inline-flex items-center rounded-lg px-2 py-0.5 ${
                            holding.dayChangePercentage === 0
                              ? "bg-slate-500/10 text-slate-400"
                              : isPositive
                              ? "bg-emerald-500/10 text-emerald-500"
                              : "bg-rose-500/10 text-rose-500"
                          }`}
                        >
                          {isPositive && holding.dayChangePercentage > 0 ? "+" : ""}
                          {holding.dayChangePercentage.toFixed(2)}%
                        </span>
                      </td>
                      <td className="py-4 px-3 text-right font-bold text-foreground">
                        ${holding.marketValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-4 pl-3 text-right">
                        <div className="flex flex-col items-end gap-1">
                          <span className="font-bold text-primary">
                            {holding.allocationPercentage.toFixed(2)}%
                          </span>
                          <div className="w-16 h-1 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary"
                              style={{ width: `${holding.allocationPercentage}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
