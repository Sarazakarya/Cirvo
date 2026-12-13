import { Search } from "@/assets/icons/icons";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

const HelpSearch = ({ value, onChange, placeholder }: Props) => {
  return (
    <div className="relative mx-auto mt-7 max-w-xl">
      <Search className="ds-text-disabled pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 rtl:right-4 rtl:left-auto" />

      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="ds-bg-card border-border ds-text-primary placeholder:ds-text-disabled ds-text-sm focus:border-primary focus:ring-primary/20 h-11 w-full rounded-xl border pr-4 pl-11 shadow-xs outline-none transition focus:ring-3 rtl:pr-11 rtl:pl-4"
      />
    </div>
  );
};

export default HelpSearch;
