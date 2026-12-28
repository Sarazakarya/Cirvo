"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";

import { Input } from "@/components/ui/input";
import useSearch from "../hooks/useSearch";

interface Props {
  orgId?: string;
  role?: string;
  className?: string;
}

const SearchBox = ({ orgId, role, className = "" }: Props) => {
  const t = useTranslations("dashboard.shell.search");

  const { text, setText, setOpen, showList, results, isSearching, isError } =
    useSearch(orgId, role);

  return (
    <div
      className={`relative ${className}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <Search className="ds-text-secondary pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2" />

      <Input
        type="search"
        name="dashboard-search"
        value={text}
        autoComplete="off"
        readOnly
        onFocus={(e) => {
          e.currentTarget.readOnly = false;
          setOpen(true);
        }}
        onChange={(e) => {
          setText(e.target.value);
          setOpen(true);
        }}
        placeholder={t("placeholder")}
        className="h-9 ps-9"
      />
      {showList && (
        <ul className="bg-popover absolute top-full z-50 mt-1 w-full rounded-lg border border-border p-1 shadow-md">
          {results.map((item) => (
            <li key={`${item.type}-${item.id}`}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="hover:bg-muted flex justify-between gap-2 rounded-md px-3 py-2 text-xs"
              >
                <span className="truncate">{item.label}</span>

                <span className="ds-text-secondary">
                  {item.type === "member" ? t("member") : t("recording")}
                </span>
              </Link>
            </li>
          ))}

          {results.length === 0 && (
            <li className="ds-text-secondary px-3 py-2 text-xs">
              {isSearching ? t("loading") : isError ? t("error") : t("empty")}
            </li>
          )}
        </ul>
      )}
    </div>
  );
};

export default SearchBox;
