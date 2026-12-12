import type { InputHTMLAttributes, ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";

type AuthInputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
  endAdornment?: ReactNode;
};

export function AuthInput({
  error,
  endAdornment,
  className = "",
  ...props
}: AuthInputProps) {
  return (
    <div className="w-full">
      <div className="relative">
        <Input
          {...props}
          aria-invalid={Boolean(error)}
          className={cn(
            "text-sm placeholder:text-xs placeholder:text-slate-400 border-gray-600",
            "outline-none focus:outline-none focus-visible:outline-none",
            "focus:border-blue-500 focus-visible:border-blue-500",
            "focus:ring-2 focus-visible:ring-2",
            "focus:ring-blue-500/20 focus-visible:ring-blue-500/20",
            "focus-visible:ring-offset-0",
            error &&
              "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            className,
          )}
        />

        {endAdornment}
      </div>

      {error && (
        <Text size="xs" className="mt-1.5" variant="red">
          {error}
        </Text>
      )}
    </div>
  );
}
