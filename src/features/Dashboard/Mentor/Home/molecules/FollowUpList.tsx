"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import apiClient from "@/services/ApiClient";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import Title from "@/shared/components/atoms/Title";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { formatDate } from "@/shared/utils/formatDate";

type AttendanceRecord = {
  scheduled_session_id: string;
  membership: { id: string; name: string; role: string };
  local_date: string;
  status: string;
};

const FOLLOW_UP_STATUSES = ["late", "absent", "pending_review"];

const toYMD = (date: Date) => date.toLocaleDateString("en-CA");

const FollowUpList = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.mentorHome.followUp");
  const locale = useLocale();

  const from = new Date();
  from.setDate(from.getDate() - 13);
  const to = toYMD(new Date());

  const { data, isError } = useApiQuery({
    queryKey: ["follow-ups", orgId, to],
    queryFn: () =>
      apiClient.get<{ data: AttendanceRecord[] }>(`/orgs/${orgId}/attendance`, {
        from: toYMD(from),
        to,
      }),
  });

  const items = (data?.data ?? [])
    .filter(
      (r) =>
        r.membership.role === "student" &&
        FOLLOW_UP_STATUSES.includes(r.status),
    )
    .sort((a, b) => b.local_date.localeCompare(a.local_date))
    .slice(0, 5);

  return (
    <Panel className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <Title as="h3" size="sm" variant="primary" className="font-semibold">
          {t("title")}
        </Title>
        <Link
          href="/mentor/student-attendance"
          className="ds-text-xs ds-text-brand font-medium hover:underline"
        >
          {t("viewAll")}
        </Link>
      </div>

      {!data && !isError ? (
        <div className="h-24 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700" />
      ) : items.length === 0 ? (
        <p className="ds-text-xs ds-text-secondary">{t("empty")}</p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((r) => (
            <li
              key={`${r.scheduled_session_id}-${r.membership.id}`}
              className="flex items-center justify-between gap-3 py-2"
            >
              <span className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {r.membership.name.charAt(0)}
                </span>
                <span>
                  <span className="ds-text-sm ds-text-primary block">
                    {r.membership.name}
                  </span>
                  <span className="ds-text-xs ds-text-secondary block">
                    {formatDate(`${r.local_date}T00:00:00`, locale, {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </span>
              </span>
              <span className="ds-text-xs ds-text-secondary rounded-full border border-border px-2 py-1">
                {t(`status.${r.status}`)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
};

export default FollowUpList;
