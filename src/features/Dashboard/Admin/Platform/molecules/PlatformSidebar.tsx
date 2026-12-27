"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import type { OrgStatus } from "../api/platform";
import type { getServerUser } from "@/services/session";
import { PAGES } from "../data/platform";
import PlatformSidebarUser from "./PlatformSidebarUser";

interface Props {
  active: OrgStatus;
  user: NonNullable<Awaited<ReturnType<typeof getServerUser>>>;
  onChange: (status: OrgStatus) => void;
}

const PlatformSidebar = ({ active, user, onChange }: Props) => {
  const t = useTranslations("platform");
  const [isOpen, setIsOpen] = useState(false);

  const navigation = (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
      {PAGES.map(({ status, icon: Icon }) => (
        <button
          key={status}
          type="button"
          onClick={() => {
            onChange(status);
            setIsOpen(false);
          }}
          aria-current={active === status ? "page" : undefined}
          className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
            active === status
              ? "bg-[#6254e7]/10 font-semibold text-[#6254e7]"
              : "ds-text-secondary hover:bg-muted"
          }`}
        >
          <Icon className="size-4 shrink-0" />
          {t(`pages.${status}`)}
        </button>
      ))}
    </nav>
  );

  const sidebarUser = (
    <div className="mt-auto border-t border-border pt-3">
      <PlatformSidebarUser
        user={{
          name: user.name,
          initials: user.initials,
          roleLabel: "Platform Admin",
        }}
      />
    </div>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-border p-3 md:hidden">
        <span className="ds-text-primary text-sm font-semibold">
          Platform Admin
        </span>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          className="rounded-lg border border-border p-2"
        >
          <Menu className="size-5" />
        </button>
      </div>

      <aside className="ds-bg-card hidden h-full w-64 shrink-0 flex-col gap-4 border-e border-border p-4 md:flex">
        {navigation}
        {sidebarUser}
      </aside>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <aside className="ds-bg-card absolute inset-y-0 start-0 flex w-72 max-w-[85%] flex-col gap-4 p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="ds-text-primary font-semibold">
                Platform Admin
              </span>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-2 hover:bg-muted"
              >
                <X className="size-5" />
              </button>
            </div>

            {navigation}
            {sidebarUser}
          </aside>
        </div>
      )}
    </>
  );
};

export default PlatformSidebar;
