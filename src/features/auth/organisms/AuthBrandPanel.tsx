"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

import {
  blueCircle,
  Logo,
  Logo3D,
  orangeCircle,
  pinkCircle,
  purpleCircle,
  skyCircle,
} from "@/assets/images/img";

export function AuthBrandPanel() {
  const t = useTranslations("auth.login");

  return (
    <aside className="relative hidden min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#090d2c] p-10 text-white md:flex lg:p-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(91,74,220,0.35),transparent_42%)]" />

      <div className="absolute left-1/2 top-[42%] size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br from-violet-600 via-blue-500 to-cyan-400 opacity-20 blur-3xl" />

      <div className="relative z-10">
        <Image
          src={Logo}
          alt="Cirvo logo"
          width={150}
          height={50}
          priority
          className="h-auto w-36 object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center py-12">
        <div className="relative flex size-80 items-center justify-center">
          <div className="relative size-72 overflow-hidden rounded-full">
            <Image
              src={Logo3D}
              alt="Cirvo 3D logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          <Image
            src={blueCircle}
            alt=""
            width={40}
            height={40}
            className="absolute -right-30 top-3"
          />

          <Image
            src={skyCircle}
            alt=""
            width={30}
            height={30}
            className="absolute -right-10 top-30"
          />

          <Image
            src={purpleCircle}
            alt=""
            width={40}
            height={40}
            className="absolute left-5 top-20"
          />

          <Image
            src={pinkCircle}
            alt=""
            width={30}
            height={30}
            className="absolute left-20 top-60"
          />
          <Image
            src={Logo3D}
            alt="Cirvo 3D logo"
            fill
            sizes="288px"
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="relative z-10 max-w-md space-y-3">
        <h2 className="text-lg font-semibold leading-7">{t("brandTitle")}</h2>

        <p className="text-sm text-slate-400">{t("brandDescription")}</p>
      </div>
    </aside>
  );
}
