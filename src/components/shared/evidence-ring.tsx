import { cn } from "@/lib/utils";

interface EvidenceRingProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  tone?: "risk-high" | "risk-medium" | "risk-low" | "evidence" | "verified";
  showLabel?: boolean;
  className?: string;
}

const toneStroke: Record<NonNullable<EvidenceRingProps["tone"]>, string> = {
  "risk-high": "stroke-risk-high",
  "risk-medium": "stroke-evidence",
  "risk-low": "stroke-risk-low",
  evidence: "stroke-evidence",
  verified: "stroke-verified",
};

/**
 * The recurring "forensic scan" motif: a radial confidence ring used
 * wherever we show a match, risk, or confidence percentage, instead of a
 * flat progress bar or colored pill.
 */
export function EvidenceRing({
  value,
  size = 40,
  strokeWidth = 3,
  tone = "evidence",
  showLabel = false,
  className,
}: EvidenceRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(Math.max(value, 0), 100) / 100);
  const center = size / 2;
  const ticks = [0, 90, 180, 270];

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-border-strong"
        />
        {ticks.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = center + (radius - strokeWidth / 2 - 0.5) * Math.cos(rad);
          const y1 = center + (radius - strokeWidth / 2 - 0.5) * Math.sin(rad);
          const x2 = center + (radius + strokeWidth / 2 + 0.5) * Math.cos(rad);
          const y2 = center + (radius + strokeWidth / 2 + 0.5) * Math.sin(rad);
          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeWidth={1}
              className="stroke-canvas"
            />
          );
        })}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn("transition-[stroke-dashoffset]", toneStroke[tone])}
        />
      </svg>
      {showLabel && (
        <span className="absolute font-mono text-[10px] font-tabular text-ink-secondary">
          {Math.round(value)}
        </span>
      )}
    </div>
  );
}
