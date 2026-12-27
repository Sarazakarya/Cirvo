"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Logo } from "@/assets/images/img";
import LocaleSwitcherContainer from "@/shared/components/molecule/LocaleSwitcherContainer";
import NavLinks from "../../../features/Home/HomePage/molecules/NavLinks";
import AuthButtons from "./AuthButtons";

const MobileMenu = ({ className }: { className?: string }) => {
  const t = useTranslations("nav");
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
          side={locale === "ar" ? "left" : "right"}
          className="w-72"
        >
          <SheetHeader>
            <SheetTitle>
              <Image
                src={Logo}
                alt="Cirvo logo"
                width={150}
                height={50}
                priority
                className="h-auto w-36 object-contain"
              />
            </SheetTitle>
          </SheetHeader>

          <div className="flex flex-col gap-6 px-4 pb-6">
            <NavLinks vertical onNavigate={() => setOpen(false)} />

            <div className="flex flex-col gap-2">
              <LocaleSwitcherContainer />
              <AuthButtons />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileMenu;
