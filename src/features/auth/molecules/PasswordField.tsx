"use client";

import { useState } from "react";
import { Eye, EyeOff } from "@/assets/icons/icons";
import { Label } from "@/components/ui/label";
import { AuthInput } from "../atoms/AuthInput";
import type { UseFormRegisterReturn } from "react-hook-form";

type Props = {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: string;
};

const PasswordField = ({
  id,
  label,
  placeholder,
  registration,
  error,
}: Props) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>

      <AuthInput
        id={id}
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        error={error}
        className="pe-10"
        endAdornment={
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-e-3 top-1/2 -translate-y-1/2 text-slate-400"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
        {...registration}
      />
    </div>
  );
};

export default PasswordField;
