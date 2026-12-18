import { Phone } from "@/assets/icons/icons";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import InitialsAvatar, { AvatarTone } from "../atoms/InitialsAvatar";

interface Row {
  name: string;
  initials: string;
  tone: AvatarTone;
  phone: string;
}

interface Props {
  title: string;
  columnLabel: string;
  emptyText: string;
  rows: Row[];
}

const AttendanceListPanel = ({
  title,
  columnLabel,
  emptyText,
  rows,
}: Props) => (
  <div className="space-y-2 rounded-lg border border-border p-2">
    <div className="ds-bg-muted flex items-center justify-between rounded-md px-3 py-2">
      <Title size="sm" variant="black">
        {title}
      </Title>

      <Text size="xs" variant="secondary">
        {columnLabel}
      </Text>
    </div>

    {rows.length === 0 ? (
      <Text size="xs" variant="disabled" className="px-3 py-2">
        {emptyText}
      </Text>
    ) : (
      <ul>
        {rows.map((row) => (
          <li key={row.name} className="flex items-center gap-3 px-3 py-2">
            <InitialsAvatar initials={row.initials} tone={row.tone} />

            <Text
              size="xs"
              variant="primary"
              className="min-w-0 flex-1 truncate font-medium"
            >
              {row.name}
            </Text>

            <Text
              size="xs"
              variant="primary"
              className="flex items-center gap-1.5"
            >
              <Phone className="size-3 text-primary" />
              <span dir="ltr">{row.phone}</span>
            </Text>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default AttendanceListPanel;
