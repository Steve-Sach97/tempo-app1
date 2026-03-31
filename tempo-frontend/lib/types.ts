export type DealStatus = "DRAFT" | "FUNDED" | "IN_ESCROW" | "UNDER_REVIEW" | "COMPLETED" | "DISPUTED";
export type MilestoneStatus = "UPCOMING" | "PENDING_REVIEW" | "RELEASED";
export type CreatorStatus = "ACTIVE" | "UNDER_REVIEW" | "COMPLETED" | "DRAFT";

export interface Deal {
  id: string;
  creator: string;
  handle: string;
  platform: "Instagram" | "YouTube" | "TikTok" | "Twitter/X";
  campaign: string;
  amount: number;
  status: DealStatus;
  milestone: number;
  totalMilestones: number;
  nextDue: string;
  avatarColor: string;
  followers: string;
  content: string;
}

export interface CreatorDeal {
  campaign: string;
  amount: number;
  date: string;
  status: DealStatus;
}

export interface Creator {
  id: string;
  name: string;
  handle: string;
  platform: "Instagram" | "YouTube" | "TikTok";
  followers: string;
  niche: string;
  avatarColor: string;
  totalDeals: number;
  totalPaid: number;
  lastDeal: string;
  status: CreatorStatus;
  avgEngagement: string;
  rating: number | null;
  deals: CreatorDeal[];
}
