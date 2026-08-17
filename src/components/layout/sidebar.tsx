"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/nav";
import { PersonaPopover } from "@/components/layout/persona-popover";
import { CreatorCard } from "@/components/layout/creator-card";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-canvas md:flex">
      <div className="flex items-center gap-2.5 px-5 py-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand">
          <span className="font-serif text-base italic leading-none text-brand-foreground">
            V
          </span>
        </div>
        <div className="flex flex-col leading-tight">
          <span className="font-serif text-lg tracking-tight text-ink">
            Vantage
          </span>
          <span className="text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
            Intelligence Center
          </span>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-3 pt-2">
        <span className="mb-2 px-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ink-muted">
          Monitoring
        </span>
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-2.5 rounded-md border-l-2 px-2.5 py-2 text-sm transition-colors",
                active
                  ? "border-l-brand bg-transparent font-medium text-ink"
                  : "border-l-transparent text-ink-secondary hover:bg-surface-inset hover:text-ink",
              )}
            >
              <Icon
                size={16}
                strokeWidth={2}
                className={cn(
                  active
                    ? "text-brand"
                    : "text-ink-tertiary group-hover:text-ink-secondary",
                )}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="m-3 flex flex-col gap-3">
        <CreatorCard />
        <PersonaPopover />
      </div>
    </aside>
  );
}
