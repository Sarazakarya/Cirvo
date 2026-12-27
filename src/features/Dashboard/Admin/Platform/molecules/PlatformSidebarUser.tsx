import Link from "next/link";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import InitialsAvatar from "../../AdminHome/atoms/InitialsAvatar";


interface Props {
  user: {
    name: string;
    initials: string;
    roleLabel: string;
  };
}

const PlatformSidebarUser = ({ user }: Props) => {
  const t = useTranslations("dashboard.shell");

  return (
    <div className="flex items-center gap-3 border-t border-border pt-3">
      <InitialsAvatar
        initials={user.initials}
        tone="purple"
        className="size-8"
      />

      <div className="min-w-0 flex-1">
        <p className="ds-text-sm ds-text-primary truncate font-semibold">
          {user.name}
        </p>

        <p className="ds-text-xs ds-text-secondary">{user.roleLabel}</p>
      </div>

      <Link
        href="/sign-in"
        aria-label={t("logout")}
        className="ds-text-secondary hover:text-foreground rounded-md p-1.5"
      >
        <LogOut className="size-4 rtl:-scale-x-100" />
      </Link>
    </div>
  );
};

export default PlatformSidebarUser;
