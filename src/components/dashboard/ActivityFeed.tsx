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
  {
    id: "act5",
    type: "DIVIDEND",
    asset: "AAPL",
    name: "Apple Inc.",
    amount: "+$288.00",
    timestamp: "5 days ago"
  },
  {
    id: "act6",
    type: "BUY",
    asset: "BTC",
    name: "Bitcoin",
    amount: "$3,170.00",
    quantity: "0.05",
    price: "$63,400.00",
    timestamp: "1 week ago"
  }
];

export function ActivityFeed() {
  return (
    <div className="rounded-2xl border border-border bg-card/65 backdrop-blur-md p-6 shadow-sm flex flex-col gap-5 h-full">
      <div>
        <h3 className="text-lg font-bold text-foreground">Recent Activity</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Latest orders, dividend logs, and cash distributions
        </p>
      </div>

      <div className="relative flex-1">
        {/* Vertical timeline line */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-border/50" />

        <div className="flex flex-col gap-6">
          {mockActivities.map((item) => {
            let typeColor = "";
            let icon = null;

            switch (item.type) {
              case "BUY":
                typeColor = "text-blue-500 bg-blue-500/10 border-blue-500/20";
                icon = (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                );
                break;
              case "SELL":
                typeColor = "text-rose-500 bg-rose-500/10 border-rose-500/20";
                icon = (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
                  </svg>
                );
                break;
              case "DIVIDEND":
                typeColor = "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
                icon = (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2" />
                  </svg>
                );
                break;
            }

            return (
              <div key={item.id} className="relative flex gap-4 pl-9 text-xs">
                {/* Timeline node */}
                <div className={`absolute left-1.5 top-0.5 w-5.5 h-5.5 rounded-full border flex items-center justify-center ${typeColor}`}>
                  {icon}
                </div>

                <div className="flex-1 flex items-start justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-foreground text-sm flex items-center gap-1.5">
                      {item.type} {item.asset}
                      <span className="text-[10px] font-medium text-muted-foreground">{item.name}</span>
                    </span>
                    {item.quantity && item.price ? (
                      <span className="text-muted-foreground text-xs mt-0.5">
                        {item.quantity} units @ {item.price}
                      </span>
                    ) : (
                      <span className="text-muted-foreground text-xs mt-0.5">Dividend payout</span>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`font-semibold text-sm ${
                      item.type === "DIVIDEND" ? "text-emerald-500 font-bold" : "text-foreground"
                    }`}>
                      {item.amount}
                    </span>
                    <span className="text-muted-foreground text-[10px]">{item.timestamp}</span>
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
