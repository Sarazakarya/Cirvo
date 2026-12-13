import Link from "next/link";
import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import PanelHeader from "../molecules/PanelHeader";
import { LIVE_USERS } from "../data/adminOverview";
import LiveUserRow from "../molecules/LiveUserRow";

const LiveOfficeCard = () => {
  const t = useTranslations("dashboard.overview.live");
  const tp = useTranslations("dashboard.people");

  return (
    <Panel className="space-y-5">
      <PanelHeader
        title={t("title")}
        action={
          <Link
            href="/admin/virtual-office"
            className="ds-text-xs ds-text-brand font-medium hover:underline"
          >
            {t("enterOffice")}
          </Link>
        }
      />

      <ul className="space-y-4">
        {LIVE_USERS.map((user) => (
          <LiveUserRow
            key={user.person}
            name={tp(`${user.person}.name`)}
            initials={tp(`${user.person}.initials`)}
            colorClass={user.color}
            place={`${t(`places.${user.place}`)} · ${t(`states.${user.state}`)}`}
            busy={user.state === "conversation"}
          />
        ))}
      </ul>
    </Panel>
  );
};

export default LiveOfficeCard;
