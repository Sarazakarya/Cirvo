import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTranslations } from "next-intl";
import { Member } from "../types/member";
import MembersTableRow from "./MembersTableRow";
import Text from "@/shared/components/atoms/Text";

interface Props {
  members: Member[];
  onResend: (id: string) => void;
}

export default function MembersTable({ members, onResend }: Props) {
  const t = useTranslations("dashboard.members");

  const columns = [
    "member",
    "team",
    "role",
    "availability",
    "status",
    "actions",
  ] as const;

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50/70 hover:bg-gray-50/70">
            {columns.map((column) => (
              <TableHead
                key={column}
                className="whitespace-nowrap px-5 py-4 font-semibold"
              >
                {t(`columns.${column}`)}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {members.length ? (
            members.map((member) => (
              <MembersTableRow
                key={member.id}
                member={member}
                onResend={onResend}
              />
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="h-32 text-center">
                <Text size="sm" variant="secondary">
                  {t("empty")}
                </Text>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
