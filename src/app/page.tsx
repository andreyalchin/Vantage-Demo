import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/dashboard/panel";

const FEATURES = [
  "Exposure dashboard — detected-use trends, risk distribution, platform breakdown",
  "Risk-ranked threat feed with case dockets and saved filters",
  "Explainable evidence breakdown behind every detection",
  "AI usage permissions with a live impact preview",
  "Licensing opportunity detection, with bundling insights",
  "Policy-aware recommendations tied to your own preferences",
];

const CHANGELOG = [
  {
    version: "0.0.1a",
    notes:
      "Added policy-aware reasoning, permission impact preview, licensing bundling insights, and the demo persona profile.",
  },
  {
    version: "0.0.1",
    notes:
      "Initial concept: exposure dashboard, threat feed, threat detail, rights permissions, and licensing screens.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-canvas">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-6 py-16">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand">
            <span className="font-serif text-2xl italic leading-none text-brand-foreground">
              V
            </span>
          </div>

          <span className="rounded-full border border-border-strong px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-tertiary">
            v0.0.1a
          </span>

          <div className="flex flex-col gap-2">
            <h1 className="font-serif text-4xl text-ink sm:text-5xl">
              Vantage Intelligence Center
            </h1>
            <p className="mx-auto max-w-md text-sm text-ink-tertiary sm:text-base">
              Turning AI detection into actionable rights management.
            </p>
          </div>

          <Button size="lg" asChild className="mt-1">
            <Link href="/dashboard">
              Explore Dashboard
              <ArrowRight size={15} />
            </Link>
          </Button>
        </div>

        <div className="grid w-full gap-4 text-left sm:grid-cols-2">
          <Panel title="What's inside" description="Prototype scope, v0.0.1a">
            <ul className="flex flex-col gap-2.5 text-sm text-ink-secondary">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                  {feature}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Changelog" description="Recent updates">
            <ul className="flex flex-col gap-4">
              {CHANGELOG.map((entry) => (
                <li key={entry.version}>
                  <span className="font-mono text-xs font-medium text-brand">
                    {entry.version}
                  </span>
                  <p className="mt-1 text-sm text-ink-secondary">{entry.notes}</p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
