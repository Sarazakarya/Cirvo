"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  blueCircle,
  Logo,
  Logo3D,
  pinkCircle,
  purpleCircle,
  skyCircle,
} from "@/assets/images/img";

export function AuthBrandPanel() {
  const t = useTranslations("auth.login");

  return (
    <aside className="relative hidden min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#070a24] p-10 text-white md:flex lg:p-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(88,101,242,0.34),rgba(13,18,58,0.65)_48%,rgba(5,7,26,0.98)_100%)]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 14% 18%, rgba(255,255,255,0.85) 50%, transparent 100%), radial-gradient(1.5px 1.5px at 82% 14%, rgba(165,180,252,0.8) 50%, transparent 100%), radial-gradient(1px 1px at 74% 68%, rgba(255,255,255,0.7) 50%, transparent 100%), radial-gradient(1.2px 1.2px at 26% 78%, rgba(125,211,252,0.75) 50%, transparent 100%), radial-gradient(1px 1px at 56% 12%, rgba(255,255,255,0.65) 50%, transparent 100%), radial-gradient(1px 1px at 35% 32%, rgba(255,255,255,0.5) 50%, transparent 100%)",
        }}
      />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.28)_0%,rgba(129,140,248,0.22)_45%,transparent_72%)] blur-2xl" />

      <div className="relative z-10">
        <Image
          src={Logo}
          alt="Cirvo logo"
          width={140}
          height={42}
          priority
          className="h-9 w-auto object-contain"
        />
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-8">
        <div className="relative flex h-[360px] w-[360px] items-center justify-center lg:h-[410px] lg:w-[410px]">
          <Image
            src={Logo3D}
            alt="Cirvo 3D logo"
            fill
            sizes="(max-width: 1024px) 360px, 410px"
            priority
            className="object-contain drop-shadow-[0_0_45px_rgba(79,140,255,0.45)]"
          />

          <Image
            src={purpleCircle}
            alt=""
            aria-hidden="true"
            width={28}
            height={28}
            className="pointer-events-none absolute left-[11%] top-[22%] h-6 w-6 object-contain drop-shadow-[0_0_14px_rgba(168,85,247,0.75)]"
          />

          <Image
            src={blueCircle}
            alt=""
            aria-hidden="true"
            width={22}
            height={22}
            className="pointer-events-none absolute right-[4%] top-[14%] h-4 w-4 object-contain drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]"
          />

          <Image
            src={skyCircle}
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            className="pointer-events-none absolute right-[2%] top-[44%] h-5 w-5 object-contain drop-shadow-[0_0_14px_rgba(34,211,238,0.8)]"
          />

          <Image
            src={pinkCircle}
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            className="pointer-events-none absolute bottom-[22%] left-[19%] h-4 w-4 object-contain drop-shadow-[0_0_14px_rgba(244,114,182,0.8)]"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[12%] right-[10%] h-4 w-4 rounded-full bg-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.85)]"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-md space-y-2.5">
        <h2 className="text-lg font-semibold leading-7 text-white">
          {t("brandTitle")}
        </h2>
        <p className="text-sm leading-6 text-slate-300/80">
          {t("brandDescription")}
        </p>
      </div>
    </aside>
  );
}
