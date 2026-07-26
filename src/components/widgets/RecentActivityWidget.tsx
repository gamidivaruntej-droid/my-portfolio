"use client";

import React from "react";

interface ActivityItem {
  id: string;
  type: "BUY" | "SELL" | "DIVIDEND";
  asset: string;
  name: string;
  amount: string;
  quantity?: string;
  price?: string;
  timestamp: string;
}

const mockActivities: ActivityItem[] = [
  {
    id: "act1",
    type: "BUY",
    asset: "MSFT",
    name: "Microsoft Corp.",
    amount: "$8,304.00",
    quantity: "20",
    price: "$415.20",
    timestamp: "2 hours ago"
  },
  {
    id: "act2",
    type: "BUY",
    asset: "AAPL",
    name: "Apple Inc.",
    amount: "$4,627.50",
    quantity: "25",
    price: "$185.10",
    timestamp: "5 hours ago"
  },
  {
    id: "act3",
    type: "DIVIDEND",
    asset: "O",
    name: "Realty Income Corp",
    amount: "+$385.00",
    timestamp: "1 day ago"
  },
  {
    id: "act4",
    type: "SELL",
    asset: "XOM",
    name: "Exxon Mobil Corp.",
    amount: "$6,120.00",
    quantity: "50",
    price: "$122.40",
    timestamp: "3 days ago"
  },
];

export default function RecentActivityWidget() {
  return (
    <div className="flex flex-col bg-card p-4 rounded-xl border border-border/60 h-full overflow-hidden">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-foreground">Recent Activity</h3>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          Latest orders, dividend logs, and cash distributions
        </p>
      </div>

      <div className="relative flex-1 overflow-y-auto pr-1">
        <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-border/40" />

        <div className="flex flex-col gap-4">
          {mockActivities.map((item) => {
            let typeColor = "";
            let icon = null;

            switch (item.type) {
              case "BUY":
                typeColor = "text-blue-500 bg-blue-500/10 border-blue-500/20";
                icon = (
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                );
                break;
              case "SELL":
                typeColor = "text-rose-500 bg-rose-500/10 border-rose-500/20";
                icon = (
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
                  </svg>
                );
                break;
              case "DIVIDEND":
                typeColor = "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
                icon = (
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2" />
                  </svg>
                );
                break;
            }

            return (
              <div key={item.id} className="relative flex gap-3 pl-7 text-[11px]">
                <div className={`absolute left-1.5 top-0.5 w-4.5 h-4.5 rounded-full border flex items-center justify-center ${typeColor}`}>
                  {icon}
                </div>

                <div className="flex-1 flex items-start justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-bold text-foreground text-xs flex items-center gap-1">
                      {item.type} {item.asset}
                    </span>
                    <span className="text-muted-foreground text-[9px] truncate max-w-[100px]">{item.name}</span>
                  </div>
                  <div className="flex flex-col items-end gap-0.5">
                    <span className={`font-semibold text-xs ${
                      item.type === "DIVIDEND" ? "text-emerald-500 font-bold" : "text-foreground"
                    }`}>
                      {item.amount}
                    </span>
                    <span className="text-muted-foreground text-[8px]">{item.timestamp}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
