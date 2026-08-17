"use client";

import { ShieldCheck, Link2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { persona, type ProtectedAsset } from "@/lib/mock/persona";
import { cn } from "@/lib/utils";

function AssetRow({ asset }: { asset: ProtectedAsset }) {
  const verified = asset.status === "Verified";
  const Icon = verified ? ShieldCheck : Link2;
  return (
    <li className="flex items-center justify-between py-1.5 text-sm">
      <span className="text-ink-secondary">{asset.label}</span>
      <span
        className={cn(
          "inline-flex items-center gap-1 font-medium",
          verified ? "text-verified" : "text-brand",
        )}
      >
        <Icon size={12} />
        {asset.status}
      </span>
    </li>
  );
}

export function PersonaPopover() {
  return (
    <Popover>
      <PopoverTrigger className="w-full rounded-lg border border-border bg-surface-raised p-3 text-left outline-none transition-colors hover:bg-surface-inset focus-visible:border-border-focus">
        <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.16em] text-ink-muted">
          Subject of record
        </span>
        <div className="flex items-center gap-2.5">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-surface-inset font-serif text-xs text-ink">
              {persona.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="flex items-center gap-1 truncate text-sm text-ink">
              {persona.name}
              <ShieldCheck size={12} className="shrink-0 text-verified" />
            </span>
            <span className="truncate text-xs text-ink-tertiary">{persona.agency}</span>
          </div>
        </div>
      </PopoverTrigger>

      <PopoverContent side="right" align="end" className="w-72 p-0">
        <div className="flex items-center gap-3 border-b border-border-subtle p-4">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-brand font-serif text-sm text-brand-foreground">
              {persona.initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-sm font-medium text-ink">
              {persona.name}
              <ShieldCheck size={13} className="shrink-0 text-verified" />
            </p>
            <p className="truncate text-xs text-ink-tertiary">{persona.title}</p>
          </div>
        </div>

        <div className="p-4">
          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink-muted">
            Protected assets
          </span>
          <ul className="mt-1.5 divide-y divide-border-subtle">
            {persona.protectedAssets.map((asset) => (
              <AssetRow key={asset.label} asset={asset} />
            ))}
          </ul>
        </div>
      </PopoverContent>
    </Popover>
  );
}
