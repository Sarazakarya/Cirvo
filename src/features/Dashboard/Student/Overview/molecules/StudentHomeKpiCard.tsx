import { Card, CardContent } from "@/components/ui/card";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface StudentHomeKpiCardProps {
  label: string;
  value: number | string;
  description?: string;
  descriptionClassName?: string;
  featured?: boolean;
}

const StudentHomeKpiCard = ({
  label,
  value,
  description,
  descriptionClassName,
  featured = false,
}: StudentHomeKpiCardProps) => {
  return (
    <Card
      className={
        featured
          ? "overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-[#0b1026] via-[#0e1b38] to-[#0e5a6f] text-white shadow-sm"
          : "ds-bg-card border-border rounded-2xl shadow-xs"
      }
    >
      <CardContent className="p-5">
        <Text
          size="xs"
          variant={featured ? undefined : "secondary"}
          className={featured ? "font-medium text-white/75" : "font-medium"}
        >
          {label}
        </Text>

        <Title
          as="h3"
          size="2xl"
          variant={featured ? undefined : "primary"}
          className={`mt-2 font-bold tracking-tight ${
            featured ? "text-white" : ""
          }`}
        >
          {value}
        </Title>

        {description && (
          <Text
            size="xs"
            className={`mt-1.5 text-[11px] ${
              featured
                ? "text-white/75"
                : (descriptionClassName ?? "ds-text-secondary")
            }`}
          >
            {description}
          </Text>
        )}
      </CardContent>
    </Card>
  );
};

export default StudentHomeKpiCard;
