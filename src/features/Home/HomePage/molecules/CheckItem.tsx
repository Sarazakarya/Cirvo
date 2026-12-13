import { Check } from "lucide-react";

const CheckItem = ({ text }: { text: string }) => (
  <li className="ds-text-sm ds-text-primary flex items-start gap-3">
    <span className="ds-bg-blue  text-white mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md">
      <Check className="size-3" />
    </span>
    {text}
  </li>
);

export default CheckItem;
