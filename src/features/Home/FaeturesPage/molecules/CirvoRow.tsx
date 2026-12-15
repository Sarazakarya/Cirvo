import { Check } from "lucide-react";

const CirvoRow = ({ text }: { text: string }) => (
  <li className="flex items-start gap-3">
    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#7c6cf0] to-[#2f9bff] text-white">
      <Check className="size-3.5" />
    </span>
    <p className="ds-text-xs leading-relaxed text-white/85">{text}</p>
  </li>
);

export default CirvoRow;
