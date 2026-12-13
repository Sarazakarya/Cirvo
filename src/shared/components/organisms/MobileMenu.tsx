"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import NavLinks from "../../../features/Home/HomePage/molecules/NavLinks";
import LocaleSwitcher from "@/shared/components/molecule/LocalSwitcher";
import Image from "next/image";
import { Logo } from "@/assets/images/img";
import LocaleSwitcherContainer from "@/shared/components/molecule/LocaleSwitcherContainer";

const MobileMenu = ({ className }: { className?: string }) => {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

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
            <NavLinks vertical onNavigate={close} />

            <div className="flex flex-col gap-2">
              <LocaleSwitcherContainer />

              <Link
                href="/sign-in"
                onClick={close}
                className="flex h-11 items-center justify-center rounded-xl border border-slate-200 text-sm font-medium transition-colors hover:bg-slate-50"
              >
                {t("signIn")}
              </Link>

              <Link
                href="/register"
                onClick={close}
                className="flex h-11 items-center justify-center rounded-xl bg-linear-to-r from-[#7E68FF] via-[#1AA5D3] to-[#2F8BFF] text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                {t("startFree")}
              </Link>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileMenu;
