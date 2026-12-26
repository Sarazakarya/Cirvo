"use client";

import { useTranslations } from "next-intl";
import AccessLinkRow from "./AccessLinkRow";
import { columns } from "../data/utils";
import type { AccessLink } from "../types/ccessLink.types";
import EmptyState from "@/core/ui-states/EmptyState";

interface Props {
  links: AccessLink[];
  onRevoke: (id: string) => void;
}

const AccessLinksTable = ({ links, onRevoke }: Props) => {
  const t = useTranslations("dashboard.accessLinks");

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="overflow-x-auto p-3 sm:p-4">
        <table className="w-full min-w-[850px] border-collapse text-start">
          <thead>
            <tr className="bg-gray-100/80">
              {columns.map((column) => (
                <th
                  key={column}
                  className="px-4 py-2.5 text-start text-xs font-medium text-gray-500 first:rounded-s-lg last:rounded-e-lg"
                >
                  {t(`columns.${column}`)}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {links.length > 0 ? (
              links.map((link) => (
                <AccessLinkRow key={link.id} link={link} onRevoke={onRevoke} />
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="p-0">
                  <EmptyState
                    title={t("emptyState.title")}
                    message={t("emptyState.message")}
                    className="min-h-64"
                  />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AccessLinksTable;
