import { useTranslations } from "next-intl";
import InitialsAvatar from "../atoms/InitialsAvatar";
import { SessionUser } from "../data/session";

const TopbarUser = ({ user }: { user: SessionUser }) => {
  const t = useTranslations("dashboard.shell");

  return (
    <div className="flex items-center gap-2.5">
      <InitialsAvatar
        initials={user.initials}
        tone="purple"
        className="size-8"
      />

      <div className="hidden md:block">
        <p className="ds-text-xs ds-text-primary font-semibold">{user.name}</p>
        <p className="ds-text-xs ds-text-secondary">
          {t(`roles.${user.role}`)}
        </p>
      </div>
    </div>
  );
};

export default TopbarUser;
