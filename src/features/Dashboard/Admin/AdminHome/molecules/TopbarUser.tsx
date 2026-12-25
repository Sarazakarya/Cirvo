import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import InitialsAvatar from "../atoms/InitialsAvatar";
import { SessionUser } from "../data/session";

const TopbarUser = ({
  user,
  onLogout,
  isLoggingOut,
}: {
  user: SessionUser;
  onLogout: () => void;
  isLoggingOut: boolean;
}) => {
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

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onLogout}
        disabled={isLoggingOut}
        aria-label={t("logout")}
        title={t("logout")}
        className="ds-text-secondary size-9 rounded-lg hover:bg-muted"
      >
        <LogOut className="size-4" />
      </Button>
    </div>
  );
};

export default TopbarUser;
