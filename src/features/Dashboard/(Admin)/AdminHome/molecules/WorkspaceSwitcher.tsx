import { ChevronsUpDown } from "@/assets/icons/icons";

interface Props {
  name: string;
  meta: string;
}

const WorkspaceSwitcher = ({ name, meta }: Props) => (
  <button
    type="button"
    className="ds-bg-card flex w-full items-center gap-3 rounded-xl border border-border p-2.5 text-start"
  >
    <span className="ds-bg-brand-soft ds-text-brand flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold">
      {name.charAt(0)}
    </span>

    <span className="min-w-0 flex-1">
      <span className="ds-text-sm ds-text-primary block truncate font-semibold">
        {name}
      </span>
      <span className="ds-text-xs ds-text-secondary block truncate">
        {meta}
      </span>
    </span>

    <ChevronsUpDown className="ds-text-secondary size-4 shrink-0" />
  </button>
);

export default WorkspaceSwitcher;
