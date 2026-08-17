import { ShieldAlert } from "lucide-react";
import type { Threat } from "@/types";
import { getPolicySetting } from "@/lib/policy";
import { permissionLevelLabel } from "@/lib/labels";
import { cn } from "@/lib/utils";

const toneClass: Record<string, string> = {
  blocked: "bg-risk-high-subtle text-risk-high",
  requires_licensing: "bg-brand/10 text-brand",
  requires_approval: "bg-evidence-subtle text-evidence-foreground",
  allowed: "bg-verified-subtle text-verified",
};

export function PolicyNote({ threat }: { threat: Threat }) {
  const setting = getPolicySetting(threat);
  if (!setting) return null;

  return (
    <div
      className={cn(
        "mb-3 flex items-start gap-2.5 rounded-md px-3 py-2.5 text-sm",
        toneClass[setting.level],
      )}
    >
      <ShieldAlert size={15} className="mt-0.5 shrink-0" />
      <p>
        Matches your <span className="font-medium">{setting.category}</span> preference —
        currently set to <span className="font-medium">{permissionLevelLabel[setting.level]}</span>.
        This recommendation was generated from that setting, not a fixed rule.
      </p>
    </div>
  );
}
