"use client";

import { useState, useEffect } from "react";

export interface WidgetConfig {
  id: string;
  type: string;
  title: string;
  w: number; // 1 = col-span-1, 2 = col-span-2, 3 = col-span-3, 4 = col-span-4
  visible: boolean;
}

const defaultWidgets: WidgetConfig[] = [
  { id: "market-snapshot", type: "market-snapshot", title: "Market Snapshot", w: 4, visible: true },
  { id: "portfolio-value", type: "portfolio-value", title: "Portfolio Value", w: 1, visible: true },
  { id: "daily-pl", type: "daily-pl", title: "Daily P&L", w: 1, visible: true },
  { id: "risk-score", type: "risk-score", title: "Risk Score", w: 1, visible: true },
  { id: "recent-activity", type: "recent-activity", title: "Recent Activity", w: 1, visible: true },
  { id: "performance-chart", type: "performance-chart", title: "Performance Chart", w: 4, visible: true },
  { id: "asset-allocation", type: "asset-allocation", title: "Asset Allocation", w: 2, visible: true },
  { id: "sector-allocation", type: "sector-allocation", title: "Sector Allocation", w: 2, visible: true },
];

const STORAGE_KEY = "apex-dashboard-layout";

export function useDashboard() {
  const [widgets, setWidgets] = useState<WidgetConfig[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setWidgets(JSON.parse(saved));
      } else {
        setWidgets(defaultWidgets);
      }
    } catch (e) {
      console.error("Failed to load layout from local storage:", e);
      setWidgets(defaultWidgets);
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage whenever widgets state changes
  const saveWidgets = (newWidgets: WidgetConfig[]) => {
    setWidgets(newWidgets);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newWidgets));
    } catch (e) {
      console.error("Failed to save layout to local storage:", e);
    }
  };

  const updateWidget = (id: string, updates: Partial<WidgetConfig>) => {
    const nextWidgets = widgets.map((w) => (w.id === id ? { ...w, ...updates } : w));
    saveWidgets(nextWidgets);
  };

  const reorderWidgets = (draggedId: string, targetId: string) => {
    const draggedIdx = widgets.findIndex((w) => w.id === draggedId);
    const targetIdx = widgets.findIndex((w) => w.id === targetId);

    if (draggedIdx === -1 || targetIdx === -1) return;

    const nextWidgets = [...widgets];
    const [draggedWidget] = nextWidgets.splice(draggedIdx, 1);
    nextWidgets.splice(targetIdx, 0, draggedWidget);

    saveWidgets(nextWidgets);
  };

  const resetLayout = () => {
    saveWidgets(defaultWidgets);
  };

  const exportConfig = () => {
    const configString = JSON.stringify(widgets, null, 2);
    const blob = new Blob([configString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `apex-dashboard-config-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importConfig = (configJson: string): boolean => {
    try {
      const parsed = JSON.parse(configJson);
      if (Array.isArray(parsed) && parsed.every((w) => typeof w.id === "string" && typeof w.type === "string")) {
        saveWidgets(parsed);
        return true;
      }
    } catch (e) {
      console.error("Failed to import configuration:", e);
    }
    return false;
  };

  return {
    widgets,
    isLoaded,
    updateWidget,
    reorderWidgets,
    resetLayout,
    exportConfig,
    importConfig,
  };
}
