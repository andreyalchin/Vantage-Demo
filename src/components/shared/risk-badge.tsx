import type { RiskLevel } from "@/types";
import { riskLabel } from "@/lib/labels";
import { cn } from "@/lib/utils";

const riskStyles: Record<RiskLevel, string> = {
  high: "bg-risk-high-subtle text-risk-high",
  medium: "bg-evidence-subtle text-evidence-foreground",
  low: "bg-risk-low-subtle text-risk-low",
};

export function RiskBadge({ level, className }: { level: RiskLevel; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-2 py-0.5 text-xs font-medium",
        riskStyles[level],
        className,
      )}
    >
      {riskLabel[level]}
    </span>
  );
}
