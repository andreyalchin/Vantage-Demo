"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import type { PermissionSetting } from "@/types";
import { permissionLevelLabel, permissionLevelOrder } from "@/lib/labels";
import { describeImpact } from "@/lib/policy";
import { cn } from "@/lib/utils";

type Level = PermissionSetting["level"];

const levelActiveClass: Record<Level, string> = {
  allowed: "bg-verified text-white",
  requires_approval: "bg-evidence text-evidence-foreground",
  requires_licensing: "bg-brand text-brand-foreground",
  blocked: "bg-risk-high text-risk-high-foreground",
};

const impactToneClass: Record<Level, string> = {
  allowed: "bg-verified-subtle text-verified",
  requires_approval: "bg-evidence-subtle text-evidence-foreground",
  requires_licensing: "bg-brand/10 text-brand",
  blocked: "bg-risk-high-subtle text-risk-high",
};

export function PermissionToggle({
  setting,
  affectedCount,
}: {
  setting: PermissionSetting;
  affectedCount: number;
}) {
  const [level, setLevel] = useState<Level>(setting.level);
  const changed = level !== setting.level;

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface-raised p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md">
          <h3 className="text-sm font-medium text-ink">{setting.category}</h3>
          <p className="mt-1 text-xs text-ink-tertiary">{setting.description}</p>
          {affectedCount > 0 && (
            <p className="mt-1.5 text-xs text-ink-muted">
              {affectedCount} tracked case{affectedCount === 1 ? "" : "s"} in this category
            </p>
          )}
        </div>

        <div
          role="radiogroup"
          aria-label={`${setting.category} permission level`}
          className="flex w-fit shrink-0 gap-0.5 rounded-full border border-border-strong bg-surface-inset p-0.5"
        >
          {permissionLevelOrder.map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={level === option}
              onClick={() => setLevel(option)}
              className={cn(
                "rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors",
                level === option
                  ? levelActiveClass[option]
                  : "text-ink-tertiary hover:text-ink-secondary",
              )}
            >
              {permissionLevelLabel[option]}
            </button>
          ))}
        </div>
      </div>

      {changed && affectedCount > 0 && (
        <div
          className={cn(
            "flex items-center gap-2 rounded-md px-3 py-2 text-xs",
            impactToneClass[level],
          )}
        >
          <Info size={13} className="shrink-0" />
          {describeImpact(affectedCount, level)}
        </div>
      )}
    </div>
  );
}
