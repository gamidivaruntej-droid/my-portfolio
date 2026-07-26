"use client";

import React, { useState, useMemo } from "react";
import { mockHoldings } from "@/mock/portfolioData";
import { Holding } from "@/types";
import { HoldingsSummaryCards } from "@/components/holdings/HoldingsSummaryCards";
import { HoldingsFilters, FilterState } from "@/components/holdings/HoldingsFilters";
import { HoldingsTable } from "@/components/holdings/HoldingsTable";
import { HoldingDetailPanel } from "@/components/holdings/HoldingDetailPanel";

export default function HoldingsPage() {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    assetClass: "All",
    sector: "All",
  });
  const [selectedHolding, setSelectedHolding] = useState<Holding | null>(null);

  // Derive unique sectors and asset classes from data
  const allSectors = useMemo(
    () => [...new Set(mockHoldings.map((h) => h.sector))].sort(),
    []
  );

  const allAssetClasses = useMemo(
    () => [...new Set(mockHoldings.map((h) => h.assetClass))].sort(),
    []
  );

  // Apply filters
  const filteredHoldings = useMemo(() => {
    return mockHoldings.filter((h) => {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        !searchLower ||
        h.symbol.toLowerCase().includes(searchLower) ||
        h.name.toLowerCase().includes(searchLower);

      const matchesAssetClass =
        filters.assetClass === "All" || h.assetClass === filters.assetClass;

      const matchesSector =
        filters.sector === "All" || h.sector === filters.sector;

      return matchesSearch && matchesAssetClass && matchesSector;
    });
  }, [filters]);

  const handleRowClick = (h: Holding) => {
    setSelectedHolding((prev) => (prev?.id === h.id ? null : h));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
            Portfolio Holdings
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage and analyze all {mockHoldings.length} positions in your portfolio
          </p>
        </div>

        {/* Last updated badge */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          Live data · Updated just now
        </div>
      </div>

      {/* Analytics Summary Cards */}
      <HoldingsSummaryCards holdings={mockHoldings} />

      {/* Filter Bar */}
      <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-5 shadow-sm">
        <HoldingsFilters
          filters={filters}
          onChange={setFilters}
          assetClasses={allAssetClasses}
          sectors={allSectors}
          totalFiltered={filteredHoldings.length}
          totalAll={mockHoldings.length}
        />
      </div>

      {/* Holdings Table */}
      <HoldingsTable
        holdings={filteredHoldings}
        onRowClick={handleRowClick}
        selectedId={selectedHolding?.id}
      />

      {/* Detail Panel (slide-in overlay) */}
      {selectedHolding && (
        <HoldingDetailPanel
          holding={selectedHolding}
          onClose={() => setSelectedHolding(null)}
        />
      )}
    </div>
  );
}
