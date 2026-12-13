import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";

interface Props {
  children: string;
  className?: string;
}

const SectionDescription = ({ children, className }: Props) => (
  <Text
    variant="secondary"
    size="sm"
    className={cn("max-w-xl leading-7", className)}
  >
    {children}
  </Text>
);

export default SectionDescription;
