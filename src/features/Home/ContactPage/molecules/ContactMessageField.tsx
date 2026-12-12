import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import type { UseFormRegisterReturn } from "react-hook-form";

interface Props {
  label: string;
  placeholder: string;
  error?: string;
  registration: UseFormRegisterReturn;
}

const ContactMessageField = ({
  label,
  placeholder,
  error,
  registration,
}: Props) => {
  return (
    <div className="space-y-1.5">
      <Label htmlFor="contact-message">{label}</Label>

      <Textarea
        id="contact-message"
        rows={4}
        placeholder={placeholder}
        aria-invalid={!!error}
        {...registration}
        className={cn("min-h-24 resize-none", error && "border-destructive")}
      />

      {error && (
        <Text size="xs" variant="gray">
          {error}
        </Text>
      )}
    </div>
  );
};

export default ContactMessageField;
