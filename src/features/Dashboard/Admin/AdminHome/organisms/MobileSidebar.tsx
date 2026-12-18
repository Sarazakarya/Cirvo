"use client";
import { useState } from "react";
import { Menu } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import SidebarContent from "./SidebarContent";
import { SessionUser } from "../data/session";

interface Props {
  user: SessionUser;
  className?: string;
}

const MobileSidebar = ({ user, className }: Props) => {
  const t = useTranslations("dashboard.shell");
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <Button
        variant="ghost"
        size="icon-lg"
        aria-label={t("openMenu")}
        onClick={() => setOpen(true)}
      >
        <Menu className="size-5" />
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side={locale === "ar" ? "right" : "left"}
          className="w-72 p-0"
        >
          <SheetTitle className="sr-only">{t("openMenu")}</SheetTitle>
          <SidebarContent user={user} onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileSidebar;
