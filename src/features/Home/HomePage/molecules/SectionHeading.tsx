import { cn } from "@/lib/utils/utils";

import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";

interface Props {
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}

const SectionHeading = ({
  title,
  subtitle,
  align = "center",
  className,
}: Props) => (
  <div
    className={cn(
      "space-y-3",
      align === "center" ? "mx-auto text-center" : "text-start",
      className,
    )}
  >
    <Title as="h2" size="2xl" className="tracking-tight sm:text-3xl">
      {title}
    </Title>

    {subtitle && (
      <Text
        size="sm"
        variant="secondary"
        className="leading-relaxed sm:ds-text-base"
      >
        {subtitle}
      </Text>
    )}
  </div>
);

export default SectionHeading;
