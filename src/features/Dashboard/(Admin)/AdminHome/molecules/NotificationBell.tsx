import { Bell } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const NotificationBell = () => {
  const t = useTranslations("dashboard.shell");

  return (
    <Button type="button" variant="ghost" size="icon-lg" aria-label={t("notifications")} className="relative">
      <Bell className="size-4" />
      <span className="absolute inset-e-2 top-2 size-2 rounded-full bg-danger" />
    </Button>
  );
};

export default NotificationBell;
