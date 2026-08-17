import { Check, HandCoins, X } from "lucide-react";
import type { Threat } from "@/types";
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
import { platformLabel } from "@/lib/labels";
import { formatCompactNumber, formatCurrencyRange } from "@/lib/format";

interface ConfirmAction {
  label: string;
  icon: typeof Check;
  title: string;
  description: string;
  className: string;
  confirmLabel: string;
}

function actions(threat: Threat): ConfirmAction[] {
  const value = threat.estimatedLicensingValue!;
  return [
    {
      label: "Approve licensing discussion",
      icon: Check,
      title: "Start a licensing conversation?",
      description: `Vantage will contact ${threat.sourceCreator} with a licensing proposal in the ${formatCurrencyRange(value.min, value.max)} range and keep you updated as they respond.`,
      className: "bg-verified text-white hover:bg-verified/90",
      confirmLabel: "Approve & send",
    },
    {
      label: "Request compensation",
      icon: HandCoins,
      title: "Request compensation for past usage?",
      description: `Vantage will send a compensation request for usage to date, separate from any ongoing licensing terms.`,
      className: "",
      confirmLabel: "Send request",
    },
    {
      label: "Reject usage",
      icon: X,
      title: "Reject this usage instead?",
      description:
        "This moves the case back to the threat feed as a standard violation, where you can request a takedown instead.",
      className: "text-risk-high hover:bg-risk-high-subtle hover:text-risk-high",
      confirmLabel: "Reject & escalate",
    },
  ];
}

export function LicensingOpportunityCard({ threat }: { threat: Threat }) {
  const value = threat.estimatedLicensingValue;
  if (!value) return null;

  return (
    <div className="flex flex-col gap-5 rounded-lg border border-border bg-surface-raised p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-xs font-medium uppercase tracking-wide text-verified">
            Potential licensing opportunity
          </span>
          <h3 className="mt-1 font-serif text-lg text-ink">{threat.title}</h3>
          <p className="mt-1 max-w-lg text-sm text-ink-tertiary">{threat.description}</p>
        </div>
        <span className="shrink-0 font-mono text-xs text-ink-muted">{threat.caseId}</span>
      </div>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-y border-border-subtle py-4 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-xs text-ink-tertiary">Views</dt>
          <dd className="mt-0.5 text-ink">
            {threat.views !== undefined ? formatCompactNumber(threat.views) : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-ink-tertiary">Creator</dt>
          <dd className="mt-0.5 truncate text-ink">{threat.sourceCreator}</dd>
        </div>
        <div>
          <dt className="text-xs text-ink-tertiary">Commercial usage</dt>
          <dd className="mt-0.5 text-ink">{threat.commercialUsage ? "Yes" : "No"}</dd>
        </div>
        <div>
          <dt className="text-xs text-ink-tertiary">Platform</dt>
          <dd className="mt-0.5 text-ink">{platformLabel[threat.platform]}</dd>
        </div>
      </dl>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs text-ink-tertiary">Estimated licensing value</span>
          <p className="font-serif text-2xl text-verified">
            {formatCurrencyRange(value.min, value.max)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {actions(threat).map((action) => {
            const Icon = action.icon;
            return (
              <Dialog key={action.label}>
                <DialogTrigger asChild>
                  <Button
                    variant={action.className.includes("bg-verified") ? "default" : "outline"}
                    size="sm"
                    className={action.className}
                  >
                    <Icon size={14} />
                    {action.label}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{action.title}</DialogTitle>
                    <DialogDescription>{action.description}</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button className={action.className.includes("bg-verified") ? action.className : ""}>
                        {action.confirmLabel}
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            );
          })}
        </div>
      </div>
    </div>
  );
}
