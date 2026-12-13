import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  isActive: boolean;
  onClick: () => void;
}

const BeliefItem = ({ icon: Icon, title, subtitle, isActive, onClick }: Props) => {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`bg-card flex w-full items-center gap-3 rounded-xl border p-4 text-start transition ${
        isActive ? "border-info" : "border-transparent"
      }`}
    >
      <span className="ds-bg-brand-soft ds-text-brand flex size-9 shrink-0 items-center justify-center rounded-lg">
        <Icon className="size-4" />
      </span>

      <span>
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-xs text-muted-foreground">{subtitle}</span>
      </span>
    </button>
  );
};

export default BeliefItem;
