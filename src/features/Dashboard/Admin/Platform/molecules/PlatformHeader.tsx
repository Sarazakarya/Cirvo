"use client";

import { LogOut, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/features/auth/hooks/useLogout";
import LocaleSwitcherContainer from "@/shared/components/molecule/LocaleSwitcherContainer";

const PlatformHeader = () => {
  const t = useTranslations("platform");
  const { logout, isLoggingOut } = useLogout();

  return (
    <header className="ds-bg-card flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-gradient-to-br from-[#6254e7] to-[#3b82f6] p-2 text-white">
          <ShieldCheck className="size-5" />
        </span>
        <div>
          <p className="ds-text-primary font-bold">{t("brand")}</p>
          <p className="ds-text-secondary text-xs">{t("panel")}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <LocaleSwitcherContainer />
        <Button
          type="button"
          variant="outline"
          disabled={isLoggingOut}
          onClick={() => logout()}
          className="text-red-600"
        >
          <LogOut className="size-4" />
          <span className="hidden sm:inline">{t("logout")}</span>
        </Button>
      </div>
    </header>
  );
};

export default PlatformHeader;
