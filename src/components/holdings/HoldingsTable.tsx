"use client";

import React, { useState, useMemo } from "react";
import { Holding } from "@/types";

type SortKey = keyof Pick<
  Holding,
  | "symbol"
  | "name"
  | "assetClass"
  | "sector"
  | "quantity"
  | "avgPrice"
  | "currentPrice"
  | "marketValue"
  | "dayChangePercentage"
  | "unrealizedGainLoss"
  | "unrealizedGainLossPercentage"
  | "allocationPercentage"
>;

type SortDir = "asc" | "desc";

interface Props {
  holdings: Holding[];
  onRowClick: (h: Holding) => void;
  selectedId?: string;
}

const PAGE_SIZE = 10;

function fmt(n: number, dec = 2) {
  return n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

const COLUMNS: { key: SortKey; label: string; align: "left" | "right" }[] = [
  { key: "symbol", label: "Symbol", align: "left" },
  { key: "name", label: "Company", align: "left" },
  { key: "assetClass", label: "Class", align: "left" },
  { key: "sector", label: "Sector", align: "left" },
  { key: "quantity", label: "Qty", align: "right" },
  { key: "avgPrice", label: "Avg Cost", align: "right" },
  { key: "currentPrice", label: "Price", align: "right" },
  { key: "marketValue", label: "Mkt Value", align: "right" },
  { key: "dayChangePercentage", label: "Day P&L", align: "right" },
  { key: "unrealizedGainLoss", label: "Total P&L", align: "right" },
  { key: "unrealizedGainLossPercentage", label: "Return %", align: "right" },
  { key: "allocationPercentage", label: "Weight", align: "right" },
];

export function HoldingsTable({ holdings, onRowClick, selectedId }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("marketValue");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
    setPage(1);
  };

  const sorted = useMemo(() => {
    return [...holdings].sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      const cmp =
        typeof va === "string" && typeof vb === "string"
          ? va.localeCompare(vb)
          : (va as number) - (vb as number);
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [holdings, sortKey, sortDir]);

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col)
      return <span className="opacity-25 text-[10px] ml-0.5">⇅</span>;
    return (
      <span className="text-primary text-[10px] ml-0.5">
        {sortDir === "asc" ? "▲" : "▼"}
      </span>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Scrollable table wrapper */}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card/65 backdrop-blur-md shadow-sm">
        <table className="min-w-full text-xs">
          {/* Sticky header */}
          <thead className="sticky top-0 z-10 bg-card/95 backdrop-blur-md border-b border-border">
            <tr>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className={`py-4 px-4 font-bold text-muted-foreground uppercase tracking-wider cursor-pointer select-none whitespace-nowrap transition-colors duration-150 hover:text-foreground ${
                    col.align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  {col.label}
                  <SortIcon col={col.key} />
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-border/50">
            {paged.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="py-16 text-center text-muted-foreground text-sm">
                  No holdings match your filters.
                </td>
              </tr>
            ) : (
              paged.map((h) => {
                const isSelected = h.id === selectedId;
                const dayPos = h.dayChangePercentage >= 0;
                const totalPos = h.unrealizedGainLoss >= 0;

                return (
                  <tr
                    key={h.id}
                    onClick={() => onRowClick(h)}
                    className={`cursor-pointer transition-colors duration-150 ${
                      isSelected
                        ? "bg-primary/10 hover:bg-primary/15"
                        : "hover:bg-accent/40"
                    }`}
                  >
                    {/* Symbol */}
                    <td className="py-4 pl-4 pr-2 font-bold text-foreground whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {isSelected && (
                          <span className="w-1 h-5 rounded-full bg-primary shrink-0" />
                        )}
                        <span>{h.symbol}</span>
                      </div>
                    </td>

                    {/* Name */}
                    <td className="py-4 px-4 text-foreground max-w-[160px] truncate">
                      {h.name}
                    </td>

                    {/* Asset Class */}
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-muted text-muted-foreground whitespace-nowrap">
                        {h.assetClass}
                      </span>
                    </td>

                    {/* Sector */}
                    <td className="py-4 px-4 text-muted-foreground max-w-[130px] truncate">
                      {h.sector}
                    </td>

                    {/* Quantity */}
                    <td className="py-4 px-4 text-right text-foreground font-medium">
                      {h.quantity.toLocaleString("en-US", { maximumFractionDigits: 4 })}
                    </td>

                    {/* Avg Cost */}
                    <td className="py-4 px-4 text-right text-muted-foreground">
                      ${fmt(h.avgPrice)}
                    </td>

                    {/* Current Price */}
                    <td className="py-4 px-4 text-right font-semibold text-foreground">
                      ${fmt(h.currentPrice)}
                    </td>

                    {/* Market Value */}
                    <td className="py-4 px-4 text-right font-bold text-foreground">
                      ${fmt(h.marketValue, 0)}
                    </td>

                    {/* Day P&L */}
                    <td className="py-4 px-4 text-right">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-lg font-semibold text-[11px] ${
                          h.dayChangePercentage === 0
                            ? "bg-slate-500/10 text-slate-400"
                            : dayPos
                            ? "bg-emerald-500/10 text-emerald-500"
                            : "bg-rose-500/10 text-rose-500"
                        }`}
                      >
                        {dayPos && h.dayChangePercentage > 0 ? "+" : ""}
                        {fmt(h.dayChangePercentage)}%
                      </span>
                    </td>

                    {/* Total P&L */}
                    <td className="py-4 px-4 text-right">
                      <div className={`font-semibold ${totalPos ? "text-emerald-500" : "text-rose-500"}`}>
                        {totalPos ? "+" : ""}${fmt(h.unrealizedGainLoss, 0)}
                      </div>
                    </td>

                    {/* Return % */}
                    <td className="py-4 px-4 text-right">
                      <span
                        className={`font-bold ${totalPos ? "text-emerald-500" : "text-rose-500"}`}
                      >
                        {totalPos ? "+" : ""}
                        {fmt(h.unrealizedGainLossPercentage)}%
                      </span>
                    </td>

                    {/* Weight */}
                    <td className="py-4 pl-4 pr-4 text-right">
                      <div className="flex flex-col items-end gap-1">
                        <span className="font-bold text-primary">{fmt(h.allocationPercentage)}%</span>
                        <div className="w-14 h-1 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${Math.min(h.allocationPercentage * 4.5, 100)}%` }}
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, sorted.length)} of{" "}
            {sorted.length} holdings
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Prev
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors duration-150 ${
                  page === i + 1
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
