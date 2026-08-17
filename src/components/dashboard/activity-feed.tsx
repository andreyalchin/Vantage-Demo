import type { ActivityItem, RiskLevel } from "@/types";
import { EvidenceRing } from "@/components/shared/evidence-ring";
import { RiskBadge } from "@/components/shared/risk-badge";
import { getThreatById } from "@/lib/mock/threats";
import { platformLabel } from "@/lib/labels";
import { formatCompactNumber, formatRelativeTime } from "@/lib/format";

const ringTone: Record<RiskLevel, "risk-high" | "risk-medium" | "risk-low"> = {
  high: "risk-high",
  medium: "risk-medium",
  low: "risk-low",
};

export function ActivityFeed({
  items,
  now,
}: {
  items: ActivityItem[];
  now: Date;
}) {
  return (
    <ul className="divide-y divide-border-subtle">
      {items.map((item) => {
        const threat = getThreatById(item.threatId);
        return (
          <li key={item.id} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
            <EvidenceRing
              value={threat?.riskScore ?? 0}
              size={34}
              strokeWidth={2.5}
              tone={ringTone[item.riskLevel]}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-snug text-ink">{item.headline}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-tertiary">
                <span className="font-mono text-ink-muted">
                  {threat?.caseId}
                </span>
                <span>{platformLabel[item.platform]}</span>
                {item.views !== undefined && (
                  <span>{formatCompactNumber(item.views)} views</span>
                )}
                <span>{formatRelativeTime(item.timestamp, now)}</span>
              </div>
            </div>
            <RiskBadge level={item.riskLevel} className="shrink-0" />
          </li>
        );
      })}
    </ul>
  );
}
