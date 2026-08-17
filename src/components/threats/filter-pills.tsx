"use client";

import { cn } from "@/lib/utils";

export interface FilterOption {
  key: string;
  label: string;
  count: number;
}

export function FilterPills({
  options,
  active,
  onChange,
}: {
  options: FilterOption[];
  active: string;
  onChange: (key: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          onClick={() => onChange(option.key)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors",
            active === option.key
              ? "border-brand bg-brand text-brand-foreground"
              : "border-border text-ink-secondary hover:bg-surface-inset hover:text-ink",
          )}
        >
          {option.label}
          <span
            className={cn(
              "font-mono text-xs font-tabular",
              active === option.key ? "text-brand-foreground/70" : "text-ink-muted",
            )}
          >
            {option.count}
          </span>
        </button>
      ))}
    </div>
  );
}
