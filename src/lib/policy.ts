import type { PermissionSetting, Threat } from "@/types";
import { threats } from "@/lib/mock/threats";
import { permissionSettings } from "@/lib/mock/permissions";

export function getPolicySetting(threat: Threat): PermissionSetting | undefined {
  if (!threat.policyCategoryId) return undefined;
  return permissionSettings.find((s) => s.id === threat.policyCategoryId);
}

export function getAffectedThreats(permissionId: string): Threat[] {
  return threats.filter((t) => t.policyCategoryId === permissionId);
}

type Level = PermissionSetting["level"];

export function describeImpact(count: number, level: Level): string {
  const plural = count === 1 ? "case" : "cases";
  switch (level) {
    case "blocked":
      return `Would escalate ${count} tracked ${plural} for takedown review.`;
    case "requires_licensing":
      return `Would route ${count} tracked ${plural} into your licensing queue.`;
    case "requires_approval":
      return `Would send ${count} tracked ${plural} to your review queue.`;
    case "allowed":
      return `Would auto-clear ${count} tracked ${plural} as compliant.`;
  }
}
