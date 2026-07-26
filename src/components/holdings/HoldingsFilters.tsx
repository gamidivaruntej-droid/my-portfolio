"use client";

import React from "react";
import { AssetClass, Sector } from "@/types";

export interface FilterState {
  search: string;
  assetClass: AssetClass | "All";
  sector: Sector | "All";
}

interface Props {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  assetClasses: string[];
  sectors: string[];
  totalFiltered: number;
  totalAll: number;
}

const ASSET_CLASS_PILLS: (AssetClass | "All")[] = [
  "All",
  "Equities",
  "ETF",
  "Fixed Income",
  "Crypto",
  "Real Estate",
  "Cash",
];

export function HoldingsFilters({
  filters,
  onChange,
  sectors,
  totalFiltered,
  totalAll,
}: Props) {
  return (
    <div className="flex flex-col gap-4">
      {/* Top row: search + sector dropdown */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search symbol or name…"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
          />
          {filters.search && (
            <button
              onClick={() => onChange({ ...filters, search: "" })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Right: sector dropdown + result count */}
        <div className="flex items-center gap-3">
          {/* Sector dropdown */}
          <select
            value={filters.sector}
            onChange={(e) => onChange({ ...filters, sector: e.target.value as Sector | "All" })}
            className="text-sm bg-background border border-border rounded-xl px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 cursor-pointer"
          >
            <option value="All">All Sectors</option>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          {/* Results badge */}
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            <span className="font-bold text-foreground">{totalFiltered}</span> of {totalAll}
          </span>
        </div>
      </div>

      {/* Asset class pills */}
      <div className="flex flex-wrap gap-2">
        {ASSET_CLASS_PILLS.map((cls) => (
          <button
            key={cls}
            onClick={() => onChange({ ...filters, assetClass: cls })}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all duration-200 ${
              filters.assetClass === cls
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-card/60 border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
            }`}
          >
            {cls}
          </button>
        ))}

        {/* Clear filters button */}
        {(filters.search || filters.assetClass !== "All" || filters.sector !== "All") && (
          <button
            onClick={() => onChange({ search: "", assetClass: "All", sector: "All" })}
            className="px-4 py-1.5 text-xs font-semibold rounded-full border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 transition-all duration-200 ml-1"
          >
            ✕ Clear All
          </button>
        )}
      </div>
    </div>
  );
}
