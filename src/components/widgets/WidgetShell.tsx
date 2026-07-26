"use client";

import React, { useState, useRef } from "react";
import { WidgetConfig } from "@/hooks/useDashboard";

interface WidgetShellProps {
  widget: WidgetConfig;
  onUpdate: (id: string, updates: Partial<WidgetConfig>) => void;
  onReorder: (draggedId: string, targetId: string) => void;
  children: React.ReactNode;
}

export function WidgetShell({ widget, onUpdate, onReorder, children }: WidgetShellProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", widget.id);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    setIsDragOver(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const draggedId = e.dataTransfer.getData("text/plain");
    if (draggedId && draggedId !== widget.id) {
      onReorder(draggedId, widget.id);
    }
  };

  const widthClasses: Record<number, string> = {
    1: "col-span-1",
    2: "col-span-1 md:col-span-2",
    3: "col-span-1 md:col-span-3",
    4: "col-span-1 md:col-span-4",
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`group relative flex flex-col rounded-2xl border bg-card text-card-foreground shadow-sm transition-all duration-300 ${
        widthClasses[widget.w] || "col-span-1"
      } ${isDragging ? "opacity-40 scale-95 border-dashed border-primary" : ""} ${
        isDragOver ? "border-primary bg-primary/5 shadow-md shadow-primary/5" : "border-border/60 hover:shadow-md"
      }`}
    >
      {/* Widget Header with Drag Handle & Settings */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/40 bg-accent/10 rounded-t-2xl select-none">
        {/* Drag Handle Area */}
        <div className="flex items-center gap-2 cursor-grab active:cursor-grabbing flex-1">
          <svg className="w-4 h-4 text-muted-foreground opacity-60 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 8h16M4 16h16" />
          </svg>
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{widget.title}</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 relative">
          {/* Settings Trigger */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-1 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            title="Widget Settings"
            aria-label="Widget Settings"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>

          {/* Hide/Remove Button */}
          <button
            onClick={() => onUpdate(widget.id, { visible: false })}
            className="p-1 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
            title="Hide Widget"
            aria-label="Hide Widget"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Settings Menu Dropdown */}
          {showSettings && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setShowSettings(false)} />
              <div
                ref={dropdownRef}
                className="absolute right-0 top-6 mt-1.5 w-44 rounded-xl border border-border bg-card p-1.5 shadow-xl z-40 text-xs animate-fade-in"
              >
                <div className="px-2.5 py-1.5 font-bold text-muted-foreground border-b border-border/40 pb-1 mb-1">
                  Adjust Width
                </div>
                {([
                  { label: "Small (25%)", val: 1 },
                  { label: "Medium (50%)", val: 2 },
                  { label: "Large (75%)", val: 3 },
                  { label: "Full Width", val: 4 },
                ] as const).map((sz) => (
                  <button
                    key={sz.val}
                    onClick={() => {
                      onUpdate(widget.id, { w: sz.val });
                      setShowSettings(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left font-semibold transition-all ${
                      widget.w === sz.val
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-accent"
                    }`}
                  >
                    <span>{sz.label}</span>
                    {widget.w === sz.val && (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Widget Content Body */}
      <div className="flex-1 p-3 min-h-[140px]">{children}</div>
    </div>
  );
}
