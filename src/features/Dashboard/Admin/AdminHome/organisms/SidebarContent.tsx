"use client";
import { useTranslations } from "next-intl";
import { Role, SessionUser } from "../data/session";
import WorkspaceSwitcher from "../molecules/WorkspaceSwitcher";
import SidebarNavItem from "../molecules/SidebarNavItem";
import SidebarUser from "../molecules/SidebarUser";
import DriveStatusCard from "../molecules/DriveStatusCard";
import Logo from "../atoms/Logo";
import { NAV_BY_ROLE } from "../config/navigation";
import TopbarUser from "../molecules/TopbarUser";
import { useLogout } from "@/features/auth/hooks/useLogout";

interface Props {
  user: SessionUser;
  role?: Role;
  onNavigate?: () => void;
}

const SidebarContent = ({ user, role, onNavigate }: Props) => {
    const { logout, isLoggingOut } = useLogout();
  const t = useTranslations("dashboard");
  const tNav = useTranslations("nav");
  const activeRole = role ?? user.role;
  const sections = NAV_BY_ROLE[activeRole] ?? [];
  const useRoleNavNamespace =
    activeRole === "mentor" || activeRole === "student";

  const getSectionLabel = (key: string) =>
    useRoleNavNamespace ? tNav(`sections.${key}`) : t(`nav.sections.${key}`);

  const getItemLabel = (key: string) =>
    useRoleNavNamespace ? tNav(`items.${key}`) : t(`nav.items.${key}`);

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <Logo />

      <WorkspaceSwitcher
        name={user.workspace}
        meta={t("shell.workspaceMeta", {
          role: t(`shell.roles.${activeRole}`),
          timezone: user.timezone,
        })}
      />

      <nav className="-mx-1 flex-1 space-y-4 overflow-y-auto px-1">
        {sections.map((section, index) => (
          <div key={section.key ?? `section-${index}`} className="space-y-1">
            {section.key && (
              <p className="ds-text-xs ds-text-secondary px-3 pb-1 font-medium">
                {getSectionLabel(section.key)}
              </p>
            )}

            {section.items.map((item) => (
              <SidebarNavItem
                key={item.key}
                href={item.href}
                icon={item.icon}
                label={getItemLabel(item.key)}
                exact={item.exact}
                badge={item.badge}
                badgeTone={item.badgeTone}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ))}
      </nav>

      <DriveStatusCard workspace={user.workspace} />
    <SidebarUser user={user} onLogout={logout} isLoggingOut={isLoggingOut} />
    </div>
  );
};

export default SidebarContent;
