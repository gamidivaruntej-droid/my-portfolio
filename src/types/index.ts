export type AssetClass = "Equities" | "Fixed Income" | "Cash" | "Alternative" | "Crypto" | "Real Estate" | "ETF";

export type Sector =
  | "Technology"
  | "Consumer Discretionary"
  | "Healthcare"
  | "Financials"
  | "Energy"
  | "Industrials"
  | "Real Estate"
  | "Cash Equivalents"
  | "Cryptocurrency"
  | "Government/Corporate"
  | "Communication Services"
  | "Consumer Staples"
  | "Materials"
  | "Utilities"
  | "Mixed/Broad Market";

export interface HoldingPricePoint {
  date: string;
  price: number;
}

export interface Holding {
  id: string;
  symbol: string;
  name: string;
  assetClass: AssetClass;
  sector: Sector;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  dayChange: number;
  dayChangePercentage: number;
  marketValue: number;
  costBasis: number;
  unrealizedGainLoss: number;
  unrealizedGainLossPercentage: number;
  allocationPercentage: number;
  // Rich detail fields
  description?: string;
  country?: string;
  currency?: string;
  exchange?: string;
  marketCap?: string;
  peRatio?: number;
  dividendYield?: number;
  fiftyTwoWeekLow?: number;
  fiftyTwoWeekHigh?: number;
  priceHistory?: HoldingPricePoint[];
}

export interface HistoricalValue {
  date: string;
  value: number;
  benchmarkValue?: number;
}

export interface PerformanceMetrics {
  totalReturn: number;
  totalReturnPercentage: number;
  ytdReturn: number;
  oneYearReturn: number;
  threeYearReturnAnnualized?: number;
  bestMonthReturn: number;
  worstMonthReturn: number;
  history: HistoricalValue[];
}

export interface RiskMetrics {
  sharpeRatio: number;
  beta: number;
  alpha: number;
  volatility: number;
  maxDrawdown: number;
  valueAtRisk: number;
  treynorRatio?: number;
  sortinoRatio?: number;
}

export interface AllocationItem {
  name: string;
  value: number;
  percentage: number;
  color: string;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface PortfolioSummary {
  totalValue: number;
  totalCostBasis: number;
  totalGainLoss: number;
  totalGainLossPercentage: number;
  dayChange: number;
  dayChangePercentage: number;
}

export interface PortfolioData {
  summary: PortfolioSummary;
  holdings: Holding[];
  performance: PerformanceMetrics;
  risk: RiskMetrics;
  assetAllocation: AllocationItem[];
  sectorAllocation: AllocationItem[];
  marketIndices: MarketIndex[];
}
