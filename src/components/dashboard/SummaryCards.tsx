"use client";

import { mockPortfolioData } from "@/mock/portfolioData";

interface SummaryCardProps {
  title: string;
  value: string;
  subtext: string;
  isPositive?: boolean;
  sparklineData: number[];
  colorClass: string;
  icon?: React.ReactNode;
}

function MiniSparkline({ data, isPositive }: { data: number[]; isPositive: boolean }) {
  const width = 120;
  const height = 40;
  const padding = 4;
  
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((val, index) => {
      const x = padding + (index / (data.length - 1)) * (width - padding * 2);
      const y = padding + (1 - (val - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const color = isPositive ? "#10b981" : "#ef4444"; // Tailwind Emerald-500 or Red-500

  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function SummaryCards() {
  const { summary, risk } = mockPortfolioData;

  const cardsData: SummaryCardProps[] = [
    {
      title: "Total Portfolio Value",
      value: `$${summary.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtext: `+$${summary.dayChange.toLocaleString(undefined, { minimumFractionDigits: 2 })} (+${summary.dayChangePercentage}%) Today`,
      isPositive: summary.dayChange >= 0,
      sparklineData: [1210000, 1205000, 1222000, 1218000, 1235000, 1248650],
      colorClass: "from-blue-500/10 to-indigo-500/10 border-blue-500/20",
      icon: (
        <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Daily Profit / Loss",
      value: `${summary.dayChange >= 0 ? "+" : ""}$${summary.dayChange.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      subtext: `${summary.dayChangePercentage}% daily return`,
      isPositive: summary.dayChange >= 0,
      sparklineData: [-2000, 1500, -800, 4200, 3100, 15420],
      colorClass: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20",
      icon: (
        <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      title: "Total Return",
      value: `+$${summary.totalGainLoss.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      subtext: `+${summary.totalGainLossPercentage}% since inception`,
      isPositive: summary.totalGainLoss >= 0,
      sparklineData: [985000, 1020000, 1080000, 1140000, 1180000, 1248650],
      colorClass: "from-violet-500/10 to-purple-500/10 border-violet-500/20",
      icon: (
        <svg className="w-5 h-5 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: "Portfolio Risk Profile",
      value: `${risk.sharpeRatio} Sharpe`,
      subtext: `Beta: ${risk.beta} | VaR: $${risk.valueAtRisk.toLocaleString()}`,
      isPositive: true,
      sparklineData: [1.5, 1.62, 1.58, 1.72, 1.79, 1.84],
      colorClass: "from-amber-500/10 to-orange-500/10 border-amber-500/20",
      icon: (
        <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cardsData.map((card) => (
        <div
          key={card.title}
          className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 bg-card/65 backdrop-blur-md ${card.colorClass}`}
        >
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {card.title}
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {card.value}
              </h3>
            </div>
            <div className="p-2 rounded-xl bg-background/50 border border-border/40 shadow-inner">
              {card.icon}
            </div>
          </div>
          
          <div className="flex justify-between items-end mt-4">
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                card.isPositive
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
              }`}
            >
              {card.subtext}
            </span>
            <div className="opacity-80 hover:opacity-100 transition-opacity duration-200">
              <MiniSparkline data={card.sparklineData} isPositive={card.isPositive ?? true} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
