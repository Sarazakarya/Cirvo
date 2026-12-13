"use client";

import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/utils";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "../data/navigation";
import Link from "next/link";

interface Props {
  vertical?: boolean; 
  className?: string;
  onNavigate?: () => void; 
}

const NavLinks = ({ vertical = false, className, onNavigate }: Props) => {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "flex items-center gap-1",
        vertical && "flex-col items-stretch",
        className,
      )}
    >
      {NAV_LINKS.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.key}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "hover:bg-muted rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t(link.key)}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavLinks;
