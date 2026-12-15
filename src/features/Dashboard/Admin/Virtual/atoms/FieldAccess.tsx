
import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";

interface Props {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}

const FieldAccess = ({ label, htmlFor, error, children }: Props) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>

      {children}

      {error && (
        <p className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};

export default FieldAccess;
