import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface Props {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const DayCheckbox = ({ id, label, checked, onChange }: Props) => {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} checked={checked} onCheckedChange={(value) => onChange(value === true)} />
      <Label htmlFor={id} className="ds-text-xs font-normal">
        {label}
      </Label>
    </div>
  );
};

export default DayCheckbox;
