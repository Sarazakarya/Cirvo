"use client";

import { useTranslations } from "next-intl";
import type { OrgStatus } from "../api/platform";
import { PAGES } from "../data/platform";

interface Props {
  active: OrgStatus;
  onChange: (status: OrgStatus) => void;
}

const PlatformSidebar = ({ active, onChange }: Props) => {
  const t = useTranslations("platform");

  return (
    <aside className="ds-bg-card shrink-0 border-b border-border p-3 md:w-64 md:border-e md:border-b-0">
      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {PAGES.map(({ status, icon: Icon }) => (
          <button
            key={status}
            type="button"
            onClick={() => onChange(status)}
            aria-current={active === status ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
              active === status
                ? "bg-[#6254e7]/10 font-semibold text-[#6254e7]"
                : "ds-text-secondary hover:bg-muted"
            }`}
          >
            <Icon className="size-4" />
            {t(`pages.${status}`)}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default PlatformSidebar;
