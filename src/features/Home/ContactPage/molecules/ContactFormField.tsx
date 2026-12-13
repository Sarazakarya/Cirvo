import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import { UseFormRegisterReturn } from "react-hook-form";

interface Props {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  error?: string;
  registration: UseFormRegisterReturn;
}

const ContactFormField = ({
  id,
  label,
  placeholder,
  type = "text",
  error,
  registration,
}: Props) => {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>

      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        {...registration}
        className={cn("h-10", error && "border-destructive")}
      />

      {error && (
        <Text size="xs" variant="gray">
          {error}
        </Text>
      )}
    </div>
  );
};

export default ContactFormField;
