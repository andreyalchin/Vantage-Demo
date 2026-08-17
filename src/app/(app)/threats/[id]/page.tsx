import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { Panel } from "@/components/dashboard/panel";
import { ReasonsList } from "@/components/threats/reasons-list";
import { PolicyNote } from "@/components/threats/policy-note";
import { EvidenceBreakdown } from "@/components/threats/evidence-breakdown";
import { CaseTimeline } from "@/components/threats/case-timeline";
import { RiskScoreCard } from "@/components/threats/risk-score-card";
import { ActionPanel } from "@/components/threats/action-panel";
import { getThreatById } from "@/lib/mock/threats";
import { platformLabel, usageKindLabel } from "@/lib/labels";
import { formatCompactNumber } from "@/lib/format";

export default async function ThreatDetailPage({ params }: PageProps<"/threats/[id]">) {
  const { id } = await params;
  const threat = getThreatById(id);

  if (!threat) {
    notFound();
  }

  return (
    <>
      <Topbar
        title={threat.title}
        description={`${threat.caseId} · ${platformLabel[threat.platform]} · ${usageKindLabel[threat.usageKind]}`}
      />

      <main className="flex-1 overflow-y-auto px-6 py-6 lg:px-8 lg:py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 xl:flex-row xl:items-start">
          <div className="flex flex-1 flex-col gap-6">
            <Panel
              title="Why this was flagged"
              description="Signals that contributed to this case, in plain terms."
            >
              <PolicyNote threat={threat} />
              <ReasonsList reasons={threat.reasons} />
            </Panel>

            <Panel
              title="Evidence breakdown"
              description="Similarity scores measured against your registered identity."
            >
              <EvidenceBreakdown evidence={threat.evidence} />
            </Panel>

            <Panel title="Timeline" description="From registration to detection.">
              <CaseTimeline
                entries={[
                  {
                    label: "Original asset registered",
                    date: threat.originalAssetRegisteredAt,
                    description: "Your reference identity was added to the Vantage registry.",
                  },
                  {
                    label: "Usage detected",
                    date: threat.detectedAt,
                    description: `Matched during routine scanning on ${platformLabel[threat.platform]}.`,
                  },
                ]}
              />
            </Panel>

            <Panel title="Source" description="Where this usage was found.">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-ink-tertiary">Platform</dt>
                  <dd className="mt-0.5 text-ink">{platformLabel[threat.platform]}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-tertiary">Attributed to</dt>
                  <dd className="mt-0.5 text-ink">{threat.sourceCreator}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-tertiary">Commercial usage</dt>
                  <dd className="mt-0.5 text-ink">{threat.commercialUsage ? "Yes" : "No"}</dd>
                </div>
                {threat.views !== undefined && (
                  <div>
                    <dt className="text-xs text-ink-tertiary">Views</dt>
                    <dd className="mt-0.5 text-ink">{formatCompactNumber(threat.views)}</dd>
                  </div>
                )}
              </dl>
            </Panel>
          </div>

          <div className="flex w-full flex-col gap-6 xl:w-80 xl:shrink-0">
            <RiskScoreCard threat={threat} />
            <ActionPanel threat={threat} />
          </div>
        </div>
      </main>
    </>
  );
}
