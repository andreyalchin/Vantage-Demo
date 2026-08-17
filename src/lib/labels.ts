import type {
  Platform,
  PermissionSetting,
  RecommendedAction,
  RiskLevel,
  ThreatStatus,
  UsageKind,
} from "@/types";

type PermissionLevel = PermissionSetting["level"];

export const riskLabel: Record<RiskLevel, string> = {
  high: "High risk",
  medium: "Medium risk",
  low: "Low risk",
};

export const recommendedActionLabel: Record<RecommendedAction, string> = {
  request_takedown: "Request takedown",
  review_licensing: "Review licensing opportunity",
  monitor: "Monitor",
  contact_creator: "Contact creator",
};

export const statusLabel: Record<ThreatStatus, string> = {
  new: "New",
  under_review: "Under review",
  takedown_requested: "Takedown requested",
  licensing_in_discussion: "Licensing in discussion",
  resolved: "Resolved",
  monitoring: "Monitoring",
};

export const usageKindLabel: Record<UsageKind, string> = {
  commercial_ad: "Commercial advertisement",
  voice_cover: "AI voice cover",
  fan_art: "Fan-created artwork",
  deepfake_video: "Deepfake video",
  model_training: "Model training dataset",
  impersonation_account: "Impersonation account",
};

export const platformLabel: Record<Platform, string> = {
  YouTube: "YouTube",
  TikTok: "TikTok",
  Instagram: "Instagram",
  X: "X",
  Facebook: "Facebook",
  Web: "Web",
};

export type StatusTone = "neutral" | "evidence" | "brand" | "verified";

export const statusTone: Record<ThreatStatus, StatusTone> = {
  new: "neutral",
  under_review: "evidence",
  takedown_requested: "brand",
  licensing_in_discussion: "evidence",
  resolved: "verified",
  monitoring: "neutral",
};

export const permissionLevelLabel: Record<PermissionLevel, string> = {
  allowed: "Allowed",
  requires_approval: "Requires approval",
  requires_licensing: "Requires licensing",
  blocked: "Blocked",
};

export const permissionLevelOrder: PermissionLevel[] = [
  "allowed",
  "requires_approval",
  "requires_licensing",
  "blocked",
];

export type ActionTone = "risk" | "verified" | "neutral" | "brand";

export const recommendedActionTone: Record<RecommendedAction, ActionTone> = {
  request_takedown: "risk",
  review_licensing: "verified",
  monitor: "neutral",
  contact_creator: "brand",
};
