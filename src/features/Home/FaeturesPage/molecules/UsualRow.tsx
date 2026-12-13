import type { ReactNode } from "react";
import { X } from "lucide-react";

interface Props {
  icon: ReactNode;
  label: string;
  text: string;
}

const UsualRow = ({ icon, label, text }: Props) => (
  <li className="flex items-start gap-3">
    <div className="flex w-28 shrink-0 items-center gap-2.5 sm:w-36">
      <span className="ds-bg-brand-soft ds-text-brand flex size-7 shrink-0 items-center justify-center rounded-lg">
        {icon}
      </span>
      <span className="ds-text-xs ds-text-primary font-semibold">{label}</span>
    </div>

    <span className="ds-bg-danger-soft ds-text-danger flex size-5 shrink-0 items-center justify-center rounded-full">
      <X className="size-3" />
    </span>

    <p className="ds-text-xs ds-text-secondary">{text}</p>
  </li>
);

export default UsualRow;
