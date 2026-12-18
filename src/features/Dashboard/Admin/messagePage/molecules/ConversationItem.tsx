import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";
import { Button } from "@/components/ui/button";
import Text from "@/shared/components/atoms/Text";

interface Props {
  label: string;
  leading: ReactNode;
  active: boolean;
  onSelect: () => void;
}

const ConversationItem = ({
  label,
  leading,
  active,
  onSelect,
}: Props) => (
  <Button
    type="button"
    variant="ghost"
    onClick={onSelect}
    aria-current={active ? "true" : undefined}
    className={cn(
      "h-auto w-full justify-start gap-2 rounded-lg px-3 py-2 text-start",
      active
        ? "ds-bg-brand-soft ds-text-brand font-medium"
        : "ds-text-primary hover:bg-muted",
    )}
  >
    {leading}
    <Text className="ds-text-sm truncate">{label}</Text>
  </Button>
);

export default ConversationItem;