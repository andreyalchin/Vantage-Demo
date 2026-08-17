import { Info } from "lucide-react";
import type { Threat } from "@/types";
import { EvidenceRing } from "@/components/shared/evidence-ring";
import { RiskBadge } from "@/components/shared/risk-badge";
import { CaseNickname } from "@/components/threats/case-nickname";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const riskRingTone = (level: Threat["riskLevel"]) =>
  level === "high" ? "risk-high" : level === "medium" ? "risk-medium" : "risk-low";

export function RiskScoreCard({ threat }: { threat: Threat }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-border bg-surface-raised p-6 text-center">
      <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink-tertiary">
        Risk score
        <Tooltip>
          <TooltipTrigger>
            <Info size={13} className="text-ink-muted" />
          </TooltipTrigger>
          <TooltipContent className="max-w-64">
            Weighted from identity match confidence, commercial intent, and audience reach.
            Scores above 80 indicate high-confidence commercial misuse.
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="relative flex items-center justify-center">
        <EvidenceRing
          value={threat.riskScore}
          size={128}
          strokeWidth={9}
          tone={riskRingTone(threat.riskLevel)}
        />
        <div className="absolute flex flex-col items-center">
          <span className="font-serif text-4xl text-ink">{threat.riskScore}</span>
          <span className="text-[11px] text-ink-tertiary">/ 100</span>
        </div>
      </div>

      <RiskBadge level={threat.riskLevel} />

      <p className="font-mono text-xs text-ink-muted">{threat.caseId}</p>
      <CaseNickname />
    </div>
  );
}
