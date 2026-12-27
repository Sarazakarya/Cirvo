"use client";

import { Building2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { OrgStatus } from "../api/platform";
import { ACTIONS, isDanger } from "../data/platform";
import useOrganizations from "../hooks/useOrganizations";

const OrganizationList = ({ status }: { status: OrgStatus }) => {
  const t = useTranslations("platform");
  const locale = useLocale();
  const { list, total, isPending, isError, isChanging, run } =
    useOrganizations(status);

  return (
    <>
      <div>
        <h1 className="ds-text-primary text-2xl font-bold">
          {t(`pages.${status}`)}
        </h1>
        <p className="ds-text-secondary text-sm">
          {isPending || isError ? "…" : t("count", { count: total })}
        </p>
      </div>

      <section className="ds-bg-card flex-1 rounded-2xl border border-border p-4">
        {isPending ? (
          <Skeleton className="h-40 w-full" />
        ) : isError ? (
          <p className="py-10 text-center text-sm text-red-600">
            {t("loadError")}
          </p>
        ) : list.length === 0 ? (
          <div className="ds-text-secondary flex h-full min-h-64 flex-col items-center justify-center gap-2 text-sm">
            <Building2 className="size-10 opacity-40" />
            {t("empty")}
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {list.map((org) => (
              <li
                key={org.id}
                className="flex flex-wrap items-center justify-between gap-3 py-4"
              >
                <div>
                  <p className="ds-text-primary font-semibold">{org.name}</p>
                  {org.created_at && (
                    <p className="ds-text-secondary text-xs">
                      {new Date(org.created_at).toLocaleDateString(locale)}
                    </p>
                  )}
                </div>

                <div className="flex gap-2">
                  {ACTIONS[status].map((action) => (
                    <Button
                      key={action}
                      type="button"
                      size="sm"
                      variant={isDanger(action) ? "outline" : "default"}
                      disabled={isChanging}
                      onClick={() => run(org.id, action)}
                    >
                      {t(`actions.${action}`)}
                    </Button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
};

export default OrganizationList;
