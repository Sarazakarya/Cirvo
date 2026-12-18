import { Badge } from "@/components/ui/badge";
import { useTranslations } from "next-intl";
import { MemberRole } from "../types/member";

export default function MemberRoleBadge({ role }: { role: MemberRole }) {
  const t = useTranslations("dashboard.members.roles");

  return (
    <Badge
      variant="outline"
      className={
        role === "mentor"
          ? "border-purple-200 bg-purple-50 text-purple-700"
          : "border-blue-200 bg-blue-50 text-blue-700"
      }
    >
      {t(role)}
    </Badge>
  );
}
