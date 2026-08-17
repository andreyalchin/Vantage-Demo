import type {
  ActivityItem,
  PlatformBreakdown,
  RiskDistribution,
  SummaryMetrics,
  TimeSeriesPoint,
} from "@/types";
import { threats } from "./threats";

export const NOW = new Date("2026-08-05T09:30:00Z");

export const summaryMetrics: SummaryMetrics = {
  totalDetectedUses: 127,
  totalDetectedUsesDelta: 14,
  highRiskThreats: 8,
  highRiskThreatsDelta: 2,
  licensingOpportunities: 4,
  licensingOpportunitiesDelta: 1,
  pendingActions: 12,
  pendingActionsDelta: -3,
};

export const recentActivity: ActivityItem[] = threats
  .slice()
  .sort((a, b) => (a.detectedAt < b.detectedAt ? 1 : -1))
  .slice(0, 6)
  .map((t) => ({
    id: `activity-${t.id}`,
    threatId: t.id,
    headline: t.title,
    riskLevel: t.riskLevel,
    platform: t.platform,
    views: t.views,
    timestamp: t.detectedAt,
  }));

export const threatsOverTime: TimeSeriesPoint[] = [
  { date: "2026-07-22", count: 4 },
  { date: "2026-07-23", count: 6 },
  { date: "2026-07-24", count: 3 },
  { date: "2026-07-25", count: 7 },
  { date: "2026-07-26", count: 5 },
  { date: "2026-07-27", count: 9 },
  { date: "2026-07-28", count: 8 },
  { date: "2026-07-29", count: 6 },
  { date: "2026-07-30", count: 11 },
  { date: "2026-07-31", count: 7 },
  { date: "2026-08-01", count: 10 },
  { date: "2026-08-02", count: 13 },
  { date: "2026-08-03", count: 9 },
  { date: "2026-08-04", count: 12 },
];

export const riskDistribution: RiskDistribution[] = [
  { level: "high", count: 8 },
  { level: "medium", count: 41 },
  { level: "low", count: 78 },
];

export const platformBreakdown: PlatformBreakdown[] = [
  { platform: "YouTube", count: 38 },
  { platform: "TikTok", count: 34 },
  { platform: "Instagram", count: 27 },
  { platform: "X", count: 14 },
  { platform: "Facebook", count: 9 },
  { platform: "Web", count: 5 },
];
