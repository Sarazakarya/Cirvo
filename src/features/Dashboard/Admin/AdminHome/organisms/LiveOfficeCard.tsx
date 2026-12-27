"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import LiveUserRow from "../molecules/LiveUserRow";
import type { PresenceResponse } from "../types/overView";

const LiveOfficeCard = ({ users }: { users: PresenceResponse["data"] }) => {
  const t = useTranslations("dashboard.overview.live");

  return (
    <Panel className="space-y-5">
      <div className="flex justify-between gap-3">
        <h2 className="ds-text-primary font-bold">{t("title")}</h2>
        <Link
          href="/admin/virtual-office"
          className="ds-text-xs ds-text-brand font-medium"
        >
          {t("enterOffice")}
        </Link>
      </div>

      {users.length === 0 && <p className="ds-text-xs ds-text-secondary">—</p>}

      <ul className="max-h-64 space-y-4 overflow-y-auto">
        {users.map((u) => (
          <LiveUserRow
            key={u.membership.id}
            name={u.membership.name}
            initials={u.membership.name.trim().slice(0, 2).toUpperCase()}
            colorClass="bg-primary"
            place={[u.place?.room?.name, u.place?.status ?? u.presence]
              .filter(Boolean)
              .join(" · ")}
            busy={!!u.place?.in_conversation}
          />
        ))}
      </ul>
    </Panel>
  );
};

export default LiveOfficeCard;
