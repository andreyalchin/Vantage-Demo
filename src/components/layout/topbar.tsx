import { ChevronDown, LogOut, Settings } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TopbarProps {
  title: string;
  description: string;
}

export function Topbar({ title, description }: TopbarProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-canvas px-6 lg:px-8">
      <div className="min-w-0">
        <h1 className="truncate font-serif text-xl text-ink">{title}</h1>
        <p className="truncate text-sm text-ink-tertiary">{description}</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-1.5 rounded-full border border-border-subtle bg-evidence-subtle px-3 py-1 text-xs text-ink-secondary sm:flex">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-evidence opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-evidence" />
          </span>
          Last full scan 12m ago
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 rounded-full border border-transparent py-1 pl-1 pr-2 outline-none hover:border-border focus-visible:border-border-focus">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="bg-brand text-xs text-brand-foreground">
                AV
              </AvatarFallback>
            </Avatar>
            <ChevronDown size={14} className="text-ink-tertiary" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <Settings size={14} /> Account settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut size={14} /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
