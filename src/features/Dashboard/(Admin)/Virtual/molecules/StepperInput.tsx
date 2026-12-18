import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import Text from "@/shared/components/atoms/Text";

interface Props {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  decreaseLabel: string;
  increaseLabel: string;
}

const StepperInput = ({
  value,
  onChange,
  min,
  max,
  decreaseLabel,
  increaseLabel,
}: Props) => (
  <div className="flex h-10 items-center justify-between rounded-lg border border-input px-1">
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={decreaseLabel}
      disabled={value <= min}
      onClick={() => onChange(Math.max(min, value - 1))}
    >
      <Minus className="size-4" />
    </Button>

    <Text
      size="sm"
      variant="primary"
      className="font-medium"
    >
      {value}
    </Text>

    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={increaseLabel}
      disabled={value >= max}
      onClick={() => onChange(Math.min(max, value + 1))}
    >
      <Plus className="size-4" />
    </Button>
  </div>
);

export default StepperInput;