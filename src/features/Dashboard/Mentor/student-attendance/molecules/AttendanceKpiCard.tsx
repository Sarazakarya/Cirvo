import { Card, CardContent } from "@/components/ui/card";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface AttendanceKpiCardProps {
  label: string;
  value: number | string;
  description?: string;
  descriptionClassName?: string;
}

const AttendanceKpiCard = ({
  label,
  value,
  description,
  descriptionClassName,
}: AttendanceKpiCardProps) => {
  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="p-5">
        <Text size="xs" variant="secondary" className="font-medium">
          {label}
        </Text>

        <Title
          as="h3"
          size="2xl"
          variant="primary"
          className="mt-2 font-bold tracking-tight"
        >
          {value}
        </Title>

        {description && (
          <Text
            size="xs"
            className={`mt-1.5 text-[11px] font-medium ${descriptionClassName ?? ""}`}
          >
            {description}
          </Text>
        )}
      </CardContent>
    </Card>
  );
};

export default AttendanceKpiCard;
