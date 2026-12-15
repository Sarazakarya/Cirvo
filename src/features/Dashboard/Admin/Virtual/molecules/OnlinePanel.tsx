import { useTranslations } from "next-intl";
import GlassPanel from "../atoms/GlassPanel";
import OnlineUserRow from "./OnlineUserRow";
import { count, onlineUser } from "../data/virtualOffice";

const OnlinePanel = ({ className }: { className?: string }) => {
  const t = useTranslations("dashboard.virtualOffice");
  const tp = useTranslations("dashboard.people");

  return (
    <GlassPanel className={className}>
      <div className="space-y-3 p-3">
        <p className="text-xs font-semibold">{t("online", { count: count })}</p>

        <ul className="max-h-60 space-y-2.5 overflow-y-auto">
          {onlineUser.map((user) => (
            <OnlineUserRow
              key={user.person}
              name={tp(`${user.person}.name`)}
              initials={tp(`${user.person}.initials`)}
              colorClass={user.color}
              room={t(`rooms.${user.room}`)}
            />
          ))}
        </ul>
      </div>
    </GlassPanel>
  );
};

export default OnlinePanel;
