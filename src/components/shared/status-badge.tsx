import type { ThreatStatus } from "@/types";
import { statusLabel, statusTone, type StatusTone } from "@/lib/labels";
import { cn } from "@/lib/utils";

const toneStyles: Record<StatusTone, string> = {
  neutral: "bg-surface-inset text-ink-secondary",
  evidence: "bg-evidence-subtle text-evidence-foreground",
  brand: "bg-brand/10 text-brand",
  verified: "bg-verified-subtle text-verified",
};

export function StatusBadge({ status, className }: { status: ThreatStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
        toneStyles[statusTone[status]],
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          statusTone[status] === "neutral" && "bg-ink-tertiary",
          statusTone[status] === "evidence" && "bg-evidence",
          statusTone[status] === "brand" && "bg-brand",
          statusTone[status] === "verified" && "bg-verified",
        )}
      />
      {statusLabel[status]}
    </span>
  );
}
