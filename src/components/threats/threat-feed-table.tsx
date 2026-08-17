"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Threat } from "@/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { EvidenceRing } from "@/components/shared/evidence-ring";
import { StatusBadge } from "@/components/shared/status-badge";
import { FilterPills, type FilterOption } from "./filter-pills";
import { platformLabel, recommendedActionLabel, recommendedActionTone } from "@/lib/labels";
import { NOW } from "@/lib/mock/dashboard";
import { cn } from "@/lib/utils";

const actionToneClass: Record<string, string> = {
  risk: "text-risk-high",
  verified: "text-verified",
  neutral: "text-ink-tertiary",
  brand: "text-brand",
};

const riskRingTone = (level: Threat["riskLevel"]) =>
  level === "high" ? "risk-high" : level === "medium" ? "risk-medium" : "risk-low";

const STALE_AFTER_DAYS = 5;
const STALE_STATUSES: Threat["status"][] = ["new", "under_review"];

function daysInQueue(threat: Threat): number {
  const ms = NOW.getTime() - new Date(threat.detectedAt).getTime();
  return Math.max(0, Math.floor(ms / 86_400_000));
}

const FILTERS: { key: string; label: string; predicate: (t: Threat) => boolean }[] = [
  { key: "all", label: "All threats", predicate: () => true },
  { key: "high", label: "High risk", predicate: (t) => t.riskLevel === "high" },
  {
    key: "licensing",
    label: "Licensing opportunities",
    predicate: (t) => t.estimatedLicensingValue !== undefined,
  },
  {
    key: "pending",
    label: "Pending review",
    predicate: (t) => t.status === "new" || t.status === "under_review",
  },
];

export function ThreatFeedTable({ threats }: { threats: Threat[] }) {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const router = useRouter();

  const options: FilterOption[] = FILTERS.map((f) => ({
    key: f.key,
    label: f.label,
    count: threats.filter(f.predicate).length,
  }));

  const filtered = useMemo(() => {
    const predicate = FILTERS.find((f) => f.key === active)?.predicate ?? (() => true);
    return [...threats].filter(predicate).sort((a, b) => b.riskScore - a.riskScore);
  }, [threats, active]);

  const toggleRow = (id: string, checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const allSelected = filtered.length > 0 && filtered.every((t) => selected.has(t.id));

  const toggleAll = (checked: boolean) => {
    setSelected(checked ? new Set(filtered.map((t) => t.id)) : new Set());
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterPills options={options} active={active} onChange={setActive} />

        {selected.size > 0 && (
          <div className="flex items-center gap-2 rounded-full border border-border-strong bg-surface-inset py-1 pl-3 pr-1.5 text-xs text-ink-secondary">
            {selected.size} selected
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline">
                  Dismiss selected
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dismiss {selected.size} case{selected.size === 1 ? "" : "s"}?</DialogTitle>
                  <DialogDescription>
                    These cases will be marked as monitored rather than acted on. Vantage will
                    re-flag any of them automatically if usage grows or turns commercial.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button onClick={() => setSelected(new Set())}>Dismiss cases</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <button
              type="button"
              onClick={() => setSelected(new Set())}
              className="px-1.5 text-ink-tertiary hover:text-ink"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-surface-raised">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-9">
                <Checkbox
                  checked={allSelected}
                  onCheckedChange={(checked) => toggleAll(checked === true)}
                  aria-label="Select all"
                />
              </TableHead>
              <TableHead>Threat</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Risk score</TableHead>
              <TableHead>Detection confidence</TableHead>
              <TableHead>Recommended action</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((t) => {
              const stale = daysInQueue(t) > STALE_AFTER_DAYS && STALE_STATUSES.includes(t.status);
              return (
                <TableRow
                  key={t.id}
                  onClick={() => router.push(`/threats/${t.id}`)}
                  className="cursor-pointer"
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selected.has(t.id)}
                      onCheckedChange={(checked) => toggleRow(t.id, checked === true)}
                      aria-label={`Select ${t.title}`}
                    />
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <p className="truncate text-sm text-ink">{t.title}</p>
                    <p className="mt-0.5 font-mono text-xs text-ink-muted">{t.caseId}</p>
                  </TableCell>
                  <TableCell className="text-ink-secondary">
                    {platformLabel[t.platform]}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <EvidenceRing
                        value={t.riskScore}
                        size={26}
                        strokeWidth={2.5}
                        tone={riskRingTone(t.riskLevel)}
                      />
                      <span className="font-mono text-xs font-tabular text-ink-secondary">
                        {t.riskScore}/100
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <EvidenceRing
                        value={t.detectionConfidence}
                        size={26}
                        strokeWidth={2.5}
                        tone="evidence"
                      />
                      <span className="font-mono text-xs font-tabular text-ink-secondary">
                        {t.detectionConfidence}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={cn("text-sm", actionToneClass[recommendedActionTone[t.recommendedAction]])}>
                      {recommendedActionLabel[t.recommendedAction]}
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={t.status} />
                    <p
                      className={cn(
                        "mt-1 text-[11px]",
                        stale ? "font-medium text-evidence-foreground" : "text-ink-muted",
                      )}
                    >
                      {daysInQueue(t)}d in queue{stale ? " — stale" : ""}
                    </p>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center gap-1 px-6 py-16 text-center">
            <p className="text-sm text-ink-secondary">No threats match this filter.</p>
            <p className="text-xs text-ink-tertiary">Try a different view, like &ldquo;All threats&rdquo;.</p>
          </div>
        )}
      </div>

      <p className="text-xs text-ink-tertiary">
        Showing {filtered.length} of {threats.length} tracked cases. The full exposure count
        (127) includes lower-confidence matches not yet promoted to the case docket.
      </p>
    </div>
  );
}
