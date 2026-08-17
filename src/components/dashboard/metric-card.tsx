import { cn } from "@/lib/utils";

type MetricTone = "brand" | "risk" | "verified" | "evidence";
type DeltaTone = "good" | "bad" | "neutral";

interface MetricCardProps {
  label: string;
  value: string;
  delta: number;
  deltaLabel: string;
  deltaTone: DeltaTone;
  caption: string;
  tone: MetricTone;
}

const toneBorder: Record<MetricTone, string> = {
  brand: "border-l-brand",
  risk: "border-l-risk-high",
  verified: "border-l-verified",
  evidence: "border-l-evidence",
};

const deltaStyles: Record<DeltaTone, string> = {
  good: "bg-verified-subtle text-verified",
  bad: "bg-risk-high-subtle text-risk-high",
  neutral: "bg-surface-inset text-ink-tertiary",
};

export function MetricCard({
  label,
  value,
  delta,
  deltaLabel,
  deltaTone,
  caption,
  tone,
}: MetricCardProps) {
  const sign = delta > 0 ? "+" : delta < 0 ? "−" : "±";
  const magnitude = Math.abs(delta);

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-border border-l-[3px] bg-surface-raised p-5",
        toneBorder[tone],
      )}
    >
      <span className="text-xs font-medium uppercase tracking-wide text-ink-tertiary">
        {label}
      </span>

      <div className="flex items-baseline gap-2.5">
        <span className="font-serif text-3xl text-ink">{value}</span>
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 font-mono text-[11px] font-tabular",
            deltaStyles[deltaTone],
          )}
        >
          {sign}
          {magnitude}
        </span>
      </div>
      <span className="sr-only">{deltaLabel}</span>

      <p className="mt-auto border-t border-border-subtle pt-2.5 text-xs text-ink-tertiary">
        {caption}
      </p>
    </div>
  );
}
