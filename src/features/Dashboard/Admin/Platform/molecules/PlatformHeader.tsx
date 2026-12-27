"use client";

import { LogOut, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/features/auth/hooks/useLogout";
import LocaleSwitcherContainer from "@/shared/components/molecule/LocaleSwitcherContainer";
import Logo from "../../AdminHome/atoms/Logo";

const PlatformHeader = () => {
  const t = useTranslations("platform");
  const { logout, isLoggingOut } = useLogout();

  return (
    <header className="ds-bg-card flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border px-4 sm:px-6">
      <Logo />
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
