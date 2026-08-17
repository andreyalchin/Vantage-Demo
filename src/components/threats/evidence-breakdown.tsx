import { Info } from "lucide-react";
import type { EvidenceBreakdown as EvidenceBreakdownType } from "@/types";
import { EvidenceRing } from "@/components/shared/evidence-ring";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const rows: {
  key: keyof EvidenceBreakdownType;
  label: string;
  explanation: string;
}[] = [
  {
    key: "faceSimilarity",
    label: "Face similarity",
    explanation:
      "How closely facial geometry in the flagged content matches your registered reference images.",
  },
  {
    key: "voiceSimilarity",
    label: "Voice similarity",
    explanation:
      "How closely vocal tone, pitch, and phrasing match your registered voiceprint.",
  },
  {
    key: "visualStyleSimilarity",
    label: "Visual style similarity",
    explanation:
      "How closely composition, wardrobe, and visual identity match your known public appearances.",
  },
];

function evidenceTone(value: number): "risk-high" | "risk-medium" | "risk-low" {
  if (value >= 85) return "risk-high";
  if (value >= 60) return "risk-medium";
  return "risk-low";
}

export function EvidenceBreakdown({ evidence }: { evidence: EvidenceBreakdownType }) {
  const present = rows.filter((r) => evidence[r.key] !== undefined);

  return (
    <div className="flex flex-col divide-y divide-border-subtle">
      {present.map((row) => {
        const value = evidence[row.key] as number;
        return (
          <div key={row.key} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
            <EvidenceRing value={value} size={48} strokeWidth={4} tone={evidenceTone(value)} showLabel />
            <div className="flex min-w-0 flex-1 items-center gap-1.5">
              <span className="text-sm text-ink">{row.label}</span>
              <Tooltip>
                <TooltipTrigger>
                  <Info size={13} className="text-ink-muted" />
                </TooltipTrigger>
                <TooltipContent className="max-w-64">{row.explanation}</TooltipContent>
              </Tooltip>
            </div>
            <span className="font-mono text-sm font-tabular text-ink-secondary">{value}%</span>
          </div>
        );
      })}
    </div>
  );
}
