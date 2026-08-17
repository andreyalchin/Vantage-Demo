import { Lightbulb } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { LicensingOpportunityCard } from "@/components/licensing/licensing-opportunity-card";
import { getLicensingOpportunities } from "@/lib/mock/threats";
import { formatCurrencyRange } from "@/lib/format";
import { usageKindLabel } from "@/lib/labels";
import type { UsageKind } from "@/types";

function findBundlingInsight(opportunities: ReturnType<typeof getLicensingOpportunities>) {
  const groups = new Map<UsageKind, number>();
  for (const t of opportunities) {
    groups.set(t.usageKind, (groups.get(t.usageKind) ?? 0) + 1);
  }
  const [kind, count] = [...groups.entries()].sort((a, b) => b[1] - a[1])[0] ?? [];
  if (!kind || count < 2) return null;
  return { kind, count };
}

export default function LicensingPage() {
  const opportunities = getLicensingOpportunities();
  const combinedMin = opportunities.reduce((sum, t) => sum + (t.estimatedLicensingValue?.min ?? 0), 0);
  const combinedMax = opportunities.reduce((sum, t) => sum + (t.estimatedLicensingValue?.max ?? 0), 0);
  const bundlingInsight = findBundlingInsight(opportunities);

  return (
    <>
      <Topbar
        title="Licensing Opportunities"
        description="Unauthorized usage that could become a paid agreement instead."
      />

      <main className="flex-1 overflow-y-auto px-6 py-6 lg:px-8 lg:py-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border-subtle bg-verified-subtle p-4">
            <p className="text-sm text-ink-secondary">
              {opportunities.length} cases currently look more like a missed deal than a violation.
            </p>
            <p className="font-mono text-sm font-tabular text-verified">
              {formatCurrencyRange(combinedMin, combinedMax)} combined estimate
            </p>
          </div>

          {bundlingInsight && (
            <div className="flex items-start gap-3 rounded-lg border border-border-subtle bg-brand/5 p-4">
              <Lightbulb size={18} className="mt-0.5 shrink-0 text-brand" />
              <p className="text-sm text-ink-secondary">
                <span className="font-medium text-ink">{bundlingInsight.count} of these</span> are{" "}
                {usageKindLabel[bundlingInsight.kind].toLowerCase()} requests. Instead of
                negotiating each one individually, consider offering a standing license that
                covers this usage type going forward.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-5">
            {opportunities.map((threat) => (
              <LicensingOpportunityCard key={threat.id} threat={threat} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
