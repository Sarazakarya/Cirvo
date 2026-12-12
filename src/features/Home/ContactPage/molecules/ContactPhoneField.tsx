"use client";
import { PhoneInput } from "react-international-phone";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import type { ContactFormValues } from "../schemas/contactSchema";
import { Control, Controller, FieldError } from "react-hook-form";

interface Props {
  control: Control<ContactFormValues>;
  error?: FieldError;
  label: string;
}

const ContactPhoneField = ({ control, error, label }: Props) => {
  return (
    <div className="phone-field space-y-1.5">
      <Label>{label}</Label>

      <Controller
        name="phone"
        control={control}
        render={({ field }) => (
          <PhoneInput
            defaultCountry="eg"
            value={field.value}
            onChange={field.onChange}
            inputClassName={cn(
              "!h-10 !w-full !border-border !bg-card !text-foreground !text-sm",
              error && "!border-destructive",
            )}
            countrySelectorStyleProps={{
              buttonClassName: "!h-10 !border-border !bg-card !px-2.5",
            }}
          />
        )}
      />

      {error?.message && (
        <Text size="xs" variant="gray">
          {error.message}
        </Text>
      )}
    </div>
  );
};

export default ContactPhoneField;
