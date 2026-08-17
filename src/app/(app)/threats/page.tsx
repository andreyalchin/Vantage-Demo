import { Topbar } from "@/components/layout/topbar";
import { ThreatFeedTable } from "@/components/threats/threat-feed-table";
import { threats } from "@/lib/mock/threats";

export default function ThreatFeedPage() {
  return (
    <>
      <Topbar
        title="Threat Intelligence Feed"
        description="Every tracked case, ranked by risk and readiness to act."
      />
      <main className="flex-1 overflow-y-auto px-6 py-6 lg:px-8 lg:py-8">
        <ThreatFeedTable threats={threats} />
      </main>
    </>
  );
}
