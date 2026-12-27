"use client";
import { Bell } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  useMarkAllNotificationsRead,
  useNotifications,
} from "../hooks/useNotifications";

const NotificationBell = ({ orgId }: { orgId?: string }) => {
  const locale = useLocale();
  const t = useTranslations("dashboard.shell.notifications");
  const { data, isPending, isError } = useNotifications(orgId);
  const markAllRead = useMarkAllNotificationsRead(orgId);

  const items = data?.data ?? [];
  const unread = data?.meta.unread ?? 0;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="relative"
            aria-label={t("title")}
          >
            <Bell className="size-4" />

            {unread > 0 && (
              <span className="absolute -inset-e-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] text-white">
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </Button>
        }
      />

      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-sm font-semibold">{t("title")}</span>

          {unread > 0 && (
            <button
              type="button"
              disabled={markAllRead.isPending}
              onClick={() => markAllRead.mutate()}
              className="text-xs text-primary disabled:opacity-50"
            >
              {t("markAllRead")}
            </button>
          )}
        </div>

        <DropdownMenuSeparator className="m-0" />

        <div className="max-h-80 overflow-y-auto p-1">
          {items.length === 0 && (
            <p className="ds-text-secondary py-6 text-center text-xs">
              {isError ? t("loadError") : isPending ? t("loading") : t("empty")}
            </p>
          )}

          {items.map((notification) => (
            <DropdownMenuItem
              key={notification.id}
              className="flex flex-col items-start gap-1 py-2"
            >
              <span
                className={`text-xs ${
                  notification.read_at ? "" : "font-semibold"
                }`}
              >
                {notification.data?.title ??
                  notification.data?.message ??
                  notification.data?.body ??
                  notification.type.replace(/[._]/g, " ")}
              </span>

              <span className="ds-text-secondary text-[11px]">
                {new Date(notification.created_at).toLocaleString(locale, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </span>
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NotificationBell;
