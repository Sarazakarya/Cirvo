import type { ReactNode } from "react";
import Text from "@/shared/components/atoms/Text";

const SectionLabel = ({ children }: { children: ReactNode }) => (
  <Text className="ds-text-xs ds-text-secondary px-3 pb-1 font-medium">
    {children}
  </Text>
);

export default SectionLabel;