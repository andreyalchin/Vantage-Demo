import { AlertTriangle, Gavel, Handshake, Mail, EyeOff } from "lucide-react";
import type { RecommendedAction, Threat } from "@/types";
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

const ALL_ACTIONS: RecommendedAction[] = [
  "request_takedown",
  "review_licensing",
  "contact_creator",
  "monitor",
];

const actionCopy: Record<
  RecommendedAction,
  { label: string; icon: typeof Gavel; confirmTitle: string; confirmDescription: string }
> = {
  request_takedown: {
    label: "Request Takedown",
    icon: Gavel,
    confirmTitle: "Send a formal takedown request?",
    confirmDescription:
      "Vantage will file a removal request with the platform citing unauthorized use of your identity, and notify you when the platform responds.",
  },
  review_licensing: {
    label: "Offer Licensing Agreement",
    icon: Handshake,
    confirmTitle: "Open a licensing conversation?",
    confirmDescription:
      "Vantage will reach out to the uploader with a standard licensing proposal based on estimated usage value, on your behalf.",
  },
  contact_creator: {
    label: "Contact Creator",
    icon: Mail,
    confirmTitle: "Message this creator directly?",
    confirmDescription:
      "Sends a direct message flagging the usage and asking them to respond within 5 business days before further action.",
  },
  monitor: {
    label: "Ignore",
    icon: EyeOff,
    confirmTitle: "Ignore this case?",
    confirmDescription:
      "This case will be marked as monitored, not resolved. Vantage will re-flag it automatically if the usage grows or turns commercial.",
  },
};

export function ActionPanel({ threat }: { threat: Threat }) {
  const primary = actionCopy[threat.recommendedAction];
  const PrimaryIcon = primary.icon;
  const secondary = ALL_ACTIONS.filter((a) => a !== threat.recommendedAction);

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface-raised p-5">
      <div>
        <h2 className="font-serif text-base text-ink">What should I do?</h2>
        <p className="mt-0.5 text-xs text-ink-tertiary">
          Recommended from risk score, confidence, and your rights preferences.
        </p>
      </div>

      {threat.riskLevel === "high" && (
        <div className="flex items-start gap-2 rounded-md bg-risk-high-subtle px-3 py-2 text-xs text-risk-high">
          <AlertTriangle size={13} className="mt-0.5 shrink-0" />
          Time-sensitive — high-confidence match with active reach. Acting sooner limits
          further spread.
        </div>
      )}

      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-full justify-center">
            <PrimaryIcon size={15} />
            {primary.label}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{primary.confirmTitle}</DialogTitle>
            <DialogDescription>{primary.confirmDescription}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Confirm &amp; send</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="flex flex-col gap-2">
        {secondary.map((action) => {
          const copy = actionCopy[action];
          const Icon = copy.icon;
          return (
            <Button key={action} variant="outline" className="w-full justify-center">
              <Icon size={15} />
              {copy.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
