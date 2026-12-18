"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils/utils";

interface Props {
  href: string;
  icon: LucideIcon;
  label: string;
  exact?: boolean;
  badge?: number;
  badgeTone?: "brand" | "warning";
  onNavigate?: () => void; 
}

const BADGE_STYLES = {
  brand: "ds-bg-brand-soft ds-text-brand",
  warning: "ds-bg-warning-soft ds-text-warning",
};

const SidebarNavItem = ({ href, icon: Icon, label, exact, badge, badgeTone = "brand", onNavigate }: Props) => {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "ds-text-sm flex items-center gap-3 rounded-lg px-3 py-2 transition-colors",
        isActive
          ? "ds-bg-brand-soft ds-text-brand font-medium"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon className="size-4 shrink-0" />
      <span className="flex-1 truncate">{label}</span>

      {badge !== undefined && (
        <span
          className={cn(
            "ds-text-xs min-w-5 rounded-full px-1.5 text-center font-semibold",
            BADGE_STYLES[badgeTone],
          )}
        >
          {badge}
        </span>
      )}
    </Link>
  );
};

export default SidebarNavItem;
