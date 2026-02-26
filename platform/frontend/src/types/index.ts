export type UserRole = "INVESTOR" | "ASSET_OWNER" | "ADMINISTRATOR" | "COMPLIANCE" | "PLATFORM_ADMIN";
export type ProjectStatus = "DRAFT" | "UNDER_REVIEW" | "APPROVED" | "ACTIVE" | "FUNDED" | "IN_PROGRESS" | "DISTRIBUTING" | "COMPLETED" | "CANCELLED";
export type AssetType = "REAL_ESTATE" | "COMMERCIAL_RE" | "COMPANY_EQUITY" | "DEBT_INSTRUMENT" | "SPORTS_RIGHTS" | "INFRASTRUCTURE" | "AGRICULTURE" | "OTHER";
export type EconomicRightType = "SALE_PARTICIPATION" | "RENTAL_INCOME" | "FIXED_YIELD" | "PROFIT_SHARING" | "REVENUE_SHARING" | "HYBRID";
export type KycStatus = "PENDING" | "IN_PROGRESS" | "APPROVED" | "REJECTED" | "EXPIRED";
export type OrderType = "BUY" | "SELL";
export type InvestmentStatus = "PENDING_PAYMENT" | "PAYMENT_RECEIVED" | "TOKENS_MINTED" | "COMPLETED" | "REFUNDED" | "FAILED";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  walletAddress?: string;
  kycStatus: KycStatus;
  avatarUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  status: ProjectStatus;
  assetType: AssetType;
  economicRightType: EconomicRightType;
  jurisdiction: string;
  targetAmount: number;
  minimumInvestment: number;
  raisedAmount: number;
  expectedYield?: number;
  distributionFreq?: string;
  projectDuration?: number;
  tokenSymbol?: string;
  tokenPrice?: number;
  coverImageUrl?: string;
  galleryImages: string[];
  launchDate?: string;
  fundingDeadline?: string;
  owner: Pick<User, "id" | "firstName" | "lastName">;
  investorCount?: number;
}

export interface Investment {
  id: string;
  projectId: string;
  project: Pick<Project, "id" | "name" | "slug" | "tokenSymbol" | "coverImageUrl">;
  amount: number;
  tokenAmount: number;
  pricePerToken: number;
  status: InvestmentStatus;
  createdAt: string;
  completedAt?: string;
}

export interface DividendRound {
  id: string;
  projectId: string;
  roundNumber: number;
  totalAmount: number;
  claimedAmount: number;
  description: string;
  distributionType: "PERIODIC" | "EVENT_BASED";
  snapshotDate: string;
  isActive: boolean;
}

export interface MarketOrder {
  id: string;
  projectId: string;
  orderType: OrderType;
  tokenAmount: number;
  filledAmount: number;
  pricePerToken: number;
  status: "ACTIVE" | "PARTIALLY_FILLED" | "FILLED" | "CANCELLED" | "EXPIRED";
  createdAt: string;
  expiresAt?: string;
}

export interface PortfolioSummary {
  totalInvested: number;
  totalCurrentValue: number;
  totalDividendsReceived: number;
  unrealizedGainLoss: number;
  holdings: {
    projectId: string;
    projectName: string;
    tokenSymbol: string;
    tokenAmount: number;
    currentPrice: number;
    investedAmount: number;
    currentValue: number;
    dividendsReceived: number;
  }[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}
