"use client";

import { Label } from "@/components/ui/label";
import type { UseFormRegisterReturn } from "react-hook-form";
import { AuthInput } from "../atoms/AuthInput";

type Props = {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  type?: "text" | "email" | "number" | "tel";
  error?: string;
};

const AuthTextField = ({
  id,
  label,
  placeholder,
  registration,
  type = "text",
  error,
}: Props) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>

      <AuthInput
        id={id}
        type={type}
        placeholder={placeholder}
        error={error}
        {...registration}
      />
    </div>
  );
};

export default AuthTextField;
