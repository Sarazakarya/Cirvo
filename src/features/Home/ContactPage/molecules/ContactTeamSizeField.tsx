import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import { teamSizeOptions } from "../data/contact";
import type { ContactFormValues } from "../schemas/contactSchema";

interface Props {
  value: ContactFormValues["teamSize"];
  onChange: (value: ContactFormValues["teamSize"]) => void;
  label: string;
  error?: string;
  translate: (key: string) => string;
}

const ContactTeamSizeField = ({
  value,
  onChange,
  label,
  error,
  translate,
}: Props) => {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>

      <Select
        value={value}
        onValueChange={(selected) =>
          onChange(selected as ContactFormValues["teamSize"])
        }
      >
        <SelectTrigger
          className={cn("h-10 w-full", error && "border-destructive")}
          aria-invalid={!!error}
        >
          <SelectValue placeholder={label} />
        </SelectTrigger>

        <SelectContent>
          {teamSizeOptions.map((size) => (
            <SelectItem key={size} value={size}>
              {translate(`teamSizes.${size}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {error && (
        <Text size="xs" variant="gray">
          {error}
        </Text>
      )}
    </div>
  );
};

export default ContactTeamSizeField;
