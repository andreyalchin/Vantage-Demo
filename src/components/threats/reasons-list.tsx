import { CircleCheck } from "lucide-react";
import type { ThreatReason } from "@/types";

export function ReasonsList({ reasons }: { reasons: ThreatReason[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {reasons.map((reason) => (
        <li key={reason.label} className="flex items-start gap-2.5 text-sm text-ink-secondary">
          <CircleCheck size={16} className="mt-0.5 shrink-0 text-brand" />
          {reason.label}
        </li>
      ))}
    </ul>
  );
}
