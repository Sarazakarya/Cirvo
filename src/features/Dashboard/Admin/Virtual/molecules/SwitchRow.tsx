import { Switch } from "@/components/ui/switch";


interface Props {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const SwitchRow = ({ id, label, checked, onChange }: Props) => (
  <div className="flex items-center justify-between gap-3 py-3">
    <label htmlFor={id} className="ds-text-sm ds-text-primary cursor-pointer font-medium">
      {label}
    </label>
    <Switch id={id} checked={checked} onCheckedChange={onChange} />
  </div>
);

export default SwitchRow;
