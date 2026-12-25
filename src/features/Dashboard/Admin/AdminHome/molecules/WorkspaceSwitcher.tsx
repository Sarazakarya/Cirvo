"use client";

import { useState } from "react";
import { ChevronsUpDown } from "@/assets/icons/icons";
import { Button } from "@/components/ui/button";

interface Props {
  name: string;
  meta: string;
  activeId?: string;
  organizations?: { id: string; name: string; role: string }[];
}

function changeWorkspace(id: string, role: string) {
  document.cookie = `orgId=${id}; path=/`;
  window.location.href = `/${role}`;
}

const WorkspaceSwitcher = ({ name, meta, organizations }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button
        type="button"
        variant="ghost"
        onClick={() => setIsOpen(!isOpen)}
        className="ds-bg-card flex h-auto w-full items-center gap-3 rounded-xl border border-border p-2.5 text-start"
      >
        <span className="ds-bg-brand-soft ds-text-brand flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold">
          {name.charAt(0)}
        </span>

        <span className="min-w-0 flex-1">
          <span className="ds-text-sm ds-text-primary block truncate font-semibold">
            {name}
          </span>

          <span className="ds-text-xs ds-text-secondary block truncate">
            {meta}
          </span>
        </span>

        <ChevronsUpDown className="ds-text-secondary size-4 shrink-0" />
      </Button>

      {isOpen && (
        <div className="mt-2 space-y-1">
          {organizations?.map((org) => (
            <Button
              key={org.id}
              type="button"
              variant="ghost"
              onClick={() => changeWorkspace(org.id, org.role)}
              className="ds-text-sm ds-text-primary h-auto w-full justify-start rounded-lg px-3 py-2 text-start"
            >
              {org.name}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkspaceSwitcher;
