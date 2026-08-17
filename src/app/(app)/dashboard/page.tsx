import { Sparkles } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Panel } from "@/components/dashboard/panel";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { ThreatsOverTimeChart } from "@/components/dashboard/threats-over-time-chart";
import { RiskDistributionChart } from "@/components/dashboard/risk-distribution-chart";
import { PlatformBreakdownChart } from "@/components/dashboard/platform-breakdown-chart";
import {
  NOW,
  platformBreakdown,
  recentActivity,
  riskDistribution,
  summaryMetrics,
  threatsOverTime,
} from "@/lib/mock/dashboard";

export default function DashboardOverviewPage() {
  return (
    <>
      <Topbar
        title="AI Exposure Overview"
        description="Where your identity is being used, and what needs a decision."
      />

      <main className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-6 lg:px-8 lg:py-8">
        <div className="flex items-center gap-2.5 rounded-lg border border-border-subtle bg-surface-inset px-4 py-2.5 text-sm text-ink-secondary">
          <Sparkles size={15} className="shrink-0 text-brand" />
          Since your last visit: 2 new high-risk detections, 1 case resolved, 1 new licensing
          opportunity.
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Total detected uses"
            value={String(summaryMetrics.totalDetectedUses)}
            delta={summaryMetrics.totalDetectedUsesDelta}
            deltaLabel="new in the last 30 days"
            deltaTone="neutral"
            tone="brand"
            caption="Across 6 platforms this month"
          />
          <MetricCard
            label="High-risk threats"
            value={String(summaryMetrics.highRiskThreats)}
            delta={summaryMetrics.highRiskThreatsDelta}
            deltaLabel="more than last period"
            deltaTone="bad"
            tone="risk"
            caption="3 confirmed commercial usage"
          />
          <MetricCard
            label="Licensing opportunities"
            value={String(summaryMetrics.licensingOpportunities)}
            delta={summaryMetrics.licensingOpportunitiesDelta}
            deltaLabel="new opportunity identified"
            deltaTone="good"
            tone="verified"
            caption="Est. $18K–$52K combined value"
          />
          <MetricCard
            label="Pending actions"
            value={String(summaryMetrics.pendingActions)}
            delta={summaryMetrics.pendingActionsDelta}
            deltaLabel="fewer than last period"
            deltaTone="good"
            tone="evidence"
            caption="5 awaiting your decision"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <Panel
            title="Threats over time"
            description="Detected uses, last 14 days"
            className="xl:col-span-2"
          >
            <ThreatsOverTimeChart data={threatsOverTime} />
          </Panel>
          <Panel title="Risk distribution" description="By severity, all detected uses">
            <RiskDistributionChart data={riskDistribution} />
          </Panel>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <Panel
            title="Recent activity"
            description="Showing 6 of 127 detected uses"
            className="xl:col-span-2"
          >
            <ActivityFeed items={recentActivity} now={NOW} />
          </Panel>
          <Panel title="Where it's happening" description="Detected uses by platform">
            <PlatformBreakdownChart data={platformBreakdown} />
          </Panel>
        </div>
      </main>
    </>
  );
}
