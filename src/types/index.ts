export type Platform =
  | "YouTube"
  | "TikTok"
  | "Instagram"
  | "X"
  | "Facebook"
  | "Web";

export type RiskLevel = "high" | "medium" | "low";

export type ThreatStatus =
  | "new"
  | "under_review"
  | "takedown_requested"
  | "licensing_in_discussion"
  | "resolved"
  | "monitoring";

export type RecommendedAction =
  | "request_takedown"
  | "review_licensing"
  | "monitor"
  | "contact_creator";

export type UsageKind =
  | "commercial_ad"
  | "voice_cover"
  | "fan_art"
  | "deepfake_video"
  | "model_training"
  | "impersonation_account";

export interface EvidenceBreakdown {
  faceSimilarity?: number;
  voiceSimilarity?: number;
  visualStyleSimilarity?: number;
}

export interface ThreatReason {
  label: string;
}

export interface Threat {
  id: string;
  caseId: string; // docket-style identifier, e.g. TR-2026-0847
  title: string;
  description: string;
  usageKind: UsageKind;
  platform: Platform;
  riskScore: number; // 0-100
  riskLevel: RiskLevel;
  detectionConfidence: number; // 0-100
  recommendedAction: RecommendedAction;
  status: ThreatStatus;
  views?: number;
  commercialUsage: boolean;
  detectedAt: string; // ISO date
  originalAssetRegisteredAt?: string; // ISO date
  sourceCreator: string;
  reasons: ThreatReason[];
  evidence: EvidenceBreakdown;
  estimatedLicensingValue?: { min: number; max: number };
  /** Links this threat to a category in permissionSettings, when one directly applies. */
  policyCategoryId?: string;
}

export interface ActivityItem {
  id: string;
  threatId: string;
  headline: string;
  riskLevel: RiskLevel;
  platform: Platform;
  views?: number;
  timestamp: string; // ISO date
}

export interface TimeSeriesPoint {
  date: string; // ISO date
  count: number;
}

export interface PlatformBreakdown {
  platform: Platform;
  count: number;
}

export interface RiskDistribution {
  level: RiskLevel;
  count: number;
}

export interface SummaryMetrics {
  totalDetectedUses: number;
  totalDetectedUsesDelta: number;
  highRiskThreats: number;
  highRiskThreatsDelta: number;
  licensingOpportunities: number;
  licensingOpportunitiesDelta: number;
  pendingActions: number;
  pendingActionsDelta: number;
}

export interface PermissionSetting {
  id: string;
  category: string;
  description: string;
  level: "allowed" | "requires_approval" | "requires_licensing" | "blocked";
}
