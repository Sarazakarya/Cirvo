"use client";

import { Building2, DoorOpen } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import ButtonLink from "@/shared/components/atoms/ButtonLink";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { formatDate } from "../data/date";
import TopbarUser from "../molecules/TopbarUser";
import SearchBox from "../molecules/SearchBox";
import NotificationBell from "../molecules/NotificationBell";
import { SessionUser } from "../data/session";
import MobileSidebar from "./MobileSidebar";
import LocaleSwitcherContainer from "@/shared/components/molecule/LocaleSwitcherContainer";

const DashboardTopbar = ({ user }: { user: SessionUser }) => {
  const t = useTranslations("dashboard.shell");
  const locale = useLocale();
  const { logout, isLoggingOut } = useLogout();

  const today = formatDate(new Date(), locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-background/80 sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border px-4 backdrop-blur sm:px-6">
      <MobileSidebar user={user} className="lg:hidden" />

      <div className="min-w-0">
        <h1 className="ds-text-primary truncate text-base font-bold">
          {t("title")}
        </h1>
        <p className="ds-text-xs ds-text-secondary truncate">{today}</p>
      </div>

      <div className="ms-auto flex items-center gap-1.5 sm:gap-2">
        <SearchBox
          orgId={user.organizationId}
          role={user.role}
          className="hidden w-64 xl:block"
        />

        {user.isPlatformAdmin && (
          <ButtonLink
            href="/platform"
            variant="outline"
            size="lg"
            className="rounded-lg px-3"
          >
            <Building2 className="size-4" />
            <span className="hidden sm:inline">
              {locale === "ar" ? "طلبات التسجيل" : "Sign-up requests"}
            </span>
          </ButtonLink>
        )}

        <ButtonLink
          href={`/${user.role}/virtual-office`}
          variant="gradient"
          size="lg"
          className="rounded-lg px-3"
        >
          <DoorOpen className="size-4" />
          <span className="hidden sm:inline">{t("enterOffice")}</span>
        </ButtonLink>

        <LocaleSwitcherContainer />
        <NotificationBell orgId={user.organizationId} />
        <TopbarUser user={user} onLogout={logout} isLoggingOut={isLoggingOut} />
      </div>
    </header>
  );
};

export default DashboardTopbar;
