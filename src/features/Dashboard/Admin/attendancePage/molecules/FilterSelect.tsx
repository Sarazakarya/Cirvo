import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Option {
  value: string;
  label: string;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  ariaLabel: string;
}


const FilterSelect = ({ value, onChange, options, ariaLabel }: Props) => (
  <Select value={value} onValueChange={(next) => next && onChange(next)}>
    <SelectTrigger aria-label={ariaLabel} className="h-9 w-full sm:w-36">
   
      <SelectValue>{options.find((option) => option.value === value)?.label}</SelectValue>
    </SelectTrigger>

    <SelectContent>
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

export default FilterSelect;
