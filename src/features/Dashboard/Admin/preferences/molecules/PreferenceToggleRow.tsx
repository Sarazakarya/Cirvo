"use client";
import { Controller, Control } from "react-hook-form";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import { PreferencesFormInput } from "../schemas/preferencesSchema";
import { BooleanPreferenceKey } from "../data/preferencesToggles";

interface Props {
  control: Control<PreferencesFormInput>;
  name: BooleanPreferenceKey;
  label: string;
  description?: string;
}

const PreferenceToggleRow = ({ control, name, label, description }: Props) => {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div>
        <Text size="xs" variant="primary" className="font-medium">
          {label}
        </Text>

        {description && (
          <Text size="xs" variant="secondary" className="mt-0.5">
            {description}
          </Text>
        )}
      </div>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <button
            type="button"
            role="switch"
            aria-checked={field.value}
            onClick={() => field.onChange(!field.value)}
            className={cn(
              "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors",
              field.value ? "bg-[#3b82f6]" : "bg-[#cbd5e1] dark:bg-[#334155]",
            )}
          >
            <span
              className={cn(
                "inline-block size-3.5 rounded-full bg-white transition-transform",
                field.value
                  ? "translate-x-[18px] rtl:-translate-x-[18px]"
                  : "translate-x-[3px] rtl:-translate-x-[3px]",
              )}
            />
          </button>
        )}
      />
    </div>
  );
};

export default PreferenceToggleRow;
