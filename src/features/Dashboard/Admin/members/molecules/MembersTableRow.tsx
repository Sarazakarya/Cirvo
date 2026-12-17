import { Button } from "@/components/ui/button";
import { MoreHorizontal, RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import MemberRoleBadge from "../atoms/MemberRoleBadge";
import MemberStatus from "../atoms/MemberStatus";
import { Member } from "../types/member";
import Text from "@/shared/components/atoms/Text";
import MemberAvatar from "../../Reports/atoms/MemberAvatar";

interface Props {
  member: Member;
  onResend: (id: string) => void;
}

export default function MembersTableRow({ member, onResend }: Props) {
  const t = useTranslations("dashboard.members");

  const availabilityColors = {
    online: "bg-green-500",
    offline: "bg-gray-400",
    busy: "bg-orange-500",
    inMeeting: "bg-purple-500",
  };

  return (
    <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50/70">
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <MemberAvatar initials={member.initials} color={member.color} />

          <div className="min-w-0">
            <Text size="sm" variant="primary" className="font-semibold">
              {member.name}
            </Text>
            <Text size="xs" variant="secondary">
              {member.phone}
            </Text>
          </div>
        </div>
      </td>

      <td className="px-5 py-4">
        <Text size="sm">{member.team}</Text>
      </td>

      <td className="px-5 py-4">
        <MemberRoleBadge role={member.role} />
      </td>

      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <span
            className={`size-2 rounded-full ${availabilityColors[member.availability]}`}
          />
          <Text size="sm">{t(`availability.${member.availability}`)}</Text>
        </div>
      </td>

      <td className="px-5 py-4">
        <MemberStatus status={member.status} />
      </td>

      <td className="px-5 py-4 text-end">
        {member.status === "pending" ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onResend(member.id)}
            className="gap-2 text-[#6254e7] hover:bg-purple-50 hover:text-[#6254e7]"
          >
            <RefreshCw className="size-4" />
            {t("resendInvite")}
          </Button>
        ) : (
          <Button variant="ghost" size="icon" className="size-9">
            <MoreHorizontal className="size-4" />
          </Button>
        )}
      </td>
    </tr>
  );
}
