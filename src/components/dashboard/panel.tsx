import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PanelProps {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Panel({ title, description, action, children, className }: PanelProps) {
  return (
    <section
      className={cn(
        "flex flex-col rounded-lg border border-border bg-surface-raised",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 px-5 pb-3 pt-5">
        <div>
          <h2 className="font-serif text-base text-ink">{title}</h2>
          {description && (
            <p className="mt-0.5 text-xs text-ink-tertiary">{description}</p>
          )}
        </div>
        {action}
      </div>
      <div className="flex-1 px-5 pb-5">{children}</div>
    </section>
  );
}
