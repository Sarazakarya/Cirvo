import { Badge } from "@/components/ui/badge";
import { useTranslations } from "next-intl";
import { MemberStatus as MemberStatusType } from "../types/member";

export default function MemberStatus({ status }: { status: MemberStatusType }) {
  const t = useTranslations("dashboard.members.status");

  const styles = {
    active: "border-green-200 bg-green-50 text-green-700",
    pending: "border-orange-200 bg-orange-50 text-orange-700",
    inactive: "border-gray-200 bg-gray-50 text-gray-500",
  };

  return (
    <Badge variant="outline" className={styles[status]}>
      {t(status)}
    </Badge>
  );
}
