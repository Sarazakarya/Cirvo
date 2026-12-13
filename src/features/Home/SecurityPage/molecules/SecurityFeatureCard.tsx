import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";

interface Props {
  icon: LucideIcon;
  iconClass: string;
  title: string;
  description: string;
}

const SecurityFeatureCard = ({
  icon: Icon,
  iconClass,
  title,
  description,
}: Props) => {
  return (
    <div className="ds-bg-card flex flex-col gap-4 rounded-2xl border border-border p-5 shadow-sm">
      <div
        className={cn(
          "flex size-9 items-center justify-center rounded-lg",
          iconClass,
        )}
      >
        <Icon className="size-4" />
      </div>

      <div className="space-y-1.5">
        <Title as="h3" size="sm">
          {title}
        </Title>

        <Text size="xs" className="leading-relaxed">
          {description}
        </Text>
      </div>
    </div>
  );
};

export default SecurityFeatureCard;
