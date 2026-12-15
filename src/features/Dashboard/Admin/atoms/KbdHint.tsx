// keyboard hint, e.g. ⌘K (only a visual hint for now)
const KbdHint = ({ children }: { children: string }) => (
  <kbd className="ds-text-xs ds-bg-muted ds-text-secondary rounded border border-border px-1.5 py-0.5 font-sans">
    {children}
  </kbd>
);

export default KbdHint;
