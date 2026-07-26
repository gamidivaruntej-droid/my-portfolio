"use client";

import React from "react";
import { WidgetConfig } from "@/hooks/useDashboard";

interface WidgetSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  widgets: WidgetConfig[];
  onUpdateWidget: (id: string, updates: Partial<WidgetConfig>) => void;
}

export function WidgetSelectorModal({ isOpen, onClose, widgets, onUpdateWidget }: WidgetSelectorModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />

      {/* Modal Dialog Box */}
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card/95 p-6 shadow-2xl z-10 flex flex-col gap-5 max-h-[85vh] animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-border/40 pb-3">
          <div>
            <h2 className="text-lg font-black text-foreground">Widget Customize Center</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Add or remove widgets to build your personalized command center
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-xl text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200"
            aria-label="Close Modal"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable List of widgets */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 py-1">
          {widgets.map((widget) => {
            const isVisible = widget.visible;

            return (
              <div
                key={widget.id}
                onClick={() => onUpdateWidget(widget.id, { visible: !isVisible })}
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                  isVisible
                    ? "border-primary/40 bg-primary/5 hover:border-primary/60"
                    : "border-border/60 bg-background/50 hover:border-border hover:bg-accent/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Visual Indicator Icon */}
                  <div className={`p-2 rounded-lg border ${
                    isVisible ? "bg-primary/10 border-primary/20 text-primary" : "bg-muted border-border/40 text-muted-foreground"
                  }`}>
                    {widget.type === "performance-chart" && (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    )}
                    {widget.type === "market-snapshot" && (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    )}
                    {widget.type === "recent-activity" && (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {["portfolio-value", "daily-pl", "risk-score"].includes(widget.type) && (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {["asset-allocation", "sector-allocation"].includes(widget.type) && (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.003 9.003 0 1020.945 13H11V3.055z" />
                      </svg>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <span className="font-bold text-foreground text-sm">{widget.title}</span>
                    <span className="text-[10px] text-muted-foreground mt-0.5">
                      {widget.type === "performance-chart" && "Historical growth line series"}
                      {widget.type === "market-snapshot" && "Global tickers simulation ticker"}
                      {widget.type === "recent-activity" && "Activity order histories list"}
                      {widget.type === "portfolio-value" && "Sparkline & Valuation card"}
                      {widget.type === "daily-pl" && "Sparkline & return profit card"}
                      {widget.type === "risk-score" && "Beta, Sharpe ratio profile"}
                      {widget.type === "asset-allocation" && "Asset class split donut chart"}
                      {widget.type === "sector-allocation" && "Industries breakdown donut chart"}
                    </span>
                  </div>
                </div>

                {/* IOS Style Switch Toggle Button */}
                <div
                  className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-300 ${
                    isVisible ? "bg-primary" : "bg-muted border border-border"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-card shadow-sm transition-transform duration-300 transform ${
                      isVisible ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end gap-3 border-t border-border/40 pt-4 mt-1">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 transition-all shadow-md shadow-primary/10"
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
}
