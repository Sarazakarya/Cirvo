"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import apiClient from "@/services/ApiClient";
import { useLogout } from "@/features/auth/hooks/useLogout";
import ButtonLink from "@/shared/components/atoms/ButtonLink";
import { useApiQuery } from "@/shared/hooks/useApiQuery";

type Me = { data: { name: string; memberships: { role: string }[] } };

const AuthButtons = () => {
  const t = useTranslations("nav");
  const { logout, isLoggingOut } = useLogout();
  const { data, isError } = useApiQuery({
    queryKey: ["account"],
    queryFn: () => apiClient.get<Me>("/me"),
  });

  if (!data && !isError) {
    return (
      <div className="h-9 w-32 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
    );
  }

  const user = data?.data;

  if (!user) {
    return (
      <>
        <ButtonLink href="/sign-in" variant="ghost" size="lg">
          {t("signIn")}
        </ButtonLink>
        <ButtonLink href="/sign-up" variant="gradient" size="lg">
          {t("startFree")}
        </ButtonLink>
      </>
    );
  }

  return (
    <details className="relative">
      <summary className="flex cursor-pointer list-none items-center gap-2">
        <span className="flex size-9 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
          {user.name.charAt(0)}
        </span>
        <span className="text-sm font-medium">{user.name}</span>
      </summary>

      <div className="absolute end-0 z-50 mt-2 w-44 rounded-xl border border-border bg-card p-1 shadow-lg">
        <Link
          href={`/${user.memberships[0]?.role}`}
          className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
        >
          {t("dashboard")}
        </Link>
        <button
          type="button"
          onClick={() => logout()}
          disabled={isLoggingOut}
          className="w-full cursor-pointer rounded-lg px-3 py-2 text-start text-sm text-red-600 hover:bg-muted"
        >
          {t("signOut")}
        </button>
      </div>
    </details>
  );
};

export default AuthButtons;
