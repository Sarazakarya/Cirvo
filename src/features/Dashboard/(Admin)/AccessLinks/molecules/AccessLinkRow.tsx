import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import LinkStatusBadge from "../atoms/LinkStatusBadge";
import { AccessLink } from "../types/ccessLink.types";

interface Props {
  link: AccessLink;
  onRevoke: (id: string) => void;
}

const AccessLinkRow = ({ link, onRevoke }: Props) => {
  const t = useTranslations("dashboard.accessLinks");

  const isRevocable = link.status === "active";

  return (
    <tr className="border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50/70">
      <td className="px-4 py-3.5">
        <span
          dir="ltr"
          className="block max-w-[180px] truncate text-sm font-medium text-gray-700"
        >
          {link.url}
        </span>
      </td>

      <td className="px-4 py-3.5 text-sm text-gray-600">
        {t(`types.${link.type}`)}
      </td>

      <td className="px-4 py-3.5 text-sm text-gray-600">{link.destination}</td>

      <td className="px-4 py-3.5 text-sm text-gray-600">
        {t(`expiry.${link.expires}`)}
      </td>

      <td className="px-4 py-3.5 text-sm text-gray-600">{link.usage}</td>

      <td className="px-4 py-3.5">
        <LinkStatusBadge
          status={link.status}
          label={t(`status.${link.status}`)}
        />
      </td>

      <td className="px-4 py-3.5 text-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!isRevocable}
          onClick={() => onRevoke(link.id)}
          className="h-8 rounded-lg border-gray-200 px-3 text-xs font-medium text-gray-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
        >
          {t("actions.revoke")}
        </Button>
      </td>
    </tr>
  );
};

export default AccessLinkRow;
