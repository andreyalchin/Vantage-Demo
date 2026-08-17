import type { LucideIcon } from "lucide-react";
import { Radar, ListTree, ShieldCheck, Handshake } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "Overview",
    description: "Exposure summary",
    icon: Radar,
  },
  {
    href: "/threats",
    label: "Threat Feed",
    description: "Case docket",
    icon: ListTree,
  },
  {
    href: "/permissions",
    label: "Rights Permissions",
    description: "Usage preferences",
    icon: ShieldCheck,
  },
  {
    href: "/licensing",
    label: "Licensing",
    description: "Opportunities",
    icon: Handshake,
  },
];
