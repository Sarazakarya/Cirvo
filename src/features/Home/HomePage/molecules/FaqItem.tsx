import { Minus, Plus } from "lucide-react";

interface Props {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

const FaqItem = ({ question, answer, defaultOpen = false }: Props) => (
  <details open={defaultOpen} className="group bg-muted rounded-xl px-5 py-4">
    <summary className="ds-text-sm ds-text-primary flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
      {question}
      <Plus className="size-4 shrink-0 group-open:hidden" />
      <Minus className="hidden size-4 shrink-0 group-open:block" />
    </summary>

    <p className="ds-text-sm ds-text-secondary mt-3">{answer}</p>
  </details>
);

export default FaqItem;
