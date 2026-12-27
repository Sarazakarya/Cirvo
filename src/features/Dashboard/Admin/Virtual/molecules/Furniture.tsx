// Virtual/molecules/Furniture.tsx
import type { ReactNode } from "react";

const Desk = (
  <>
    <rect x="4" y="30" width="92" height="55" rx="6" fill="#8a5a33" />
    <rect x="4" y="22" width="92" height="52" rx="6" fill="#c8915a" />
    <rect x="30" y="4" width="40" height="30" rx="4" fill="#2b3044" />
    <rect x="34" y="8" width="32" height="21" rx="2" fill="#6fd3f5" />
    <rect x="46" y="34" width="8" height="8" fill="#2b3044" />
    <rect x="30" y="50" width="40" height="12" rx="3" fill="#eceef5" />
  </>
);

const Chair = (
  <>
    <rect x="22" y="8" width="56" height="44" rx="14" fill="#3f4a6b" />
    <rect x="18" y="48" width="64" height="30" rx="12" fill="#56648c" />
    <rect x="46" y="78" width="8" height="16" fill="#2b3044" />
  </>
);

const Sofa = (
  <>
    <rect x="3" y="14" width="94" height="72" rx="16" fill="#c2553f" />
    <rect x="16" y="40" width="33" height="38" rx="8" fill="#e8745c" />
    <rect x="51" y="40" width="33" height="38" rx="8" fill="#e8745c" />
  </>
);

const Plant = (
  <>
    <path d="M30 60h40l-6 36H36Z" fill="#b9673e" />
    <circle cx="50" cy="34" r="26" fill="#2f8f5b" />
    <circle cx="30" cy="48" r="18" fill="#3fae6f" />
    <circle cx="70" cy="48" r="18" fill="#3fae6f" />
  </>
);

const Rug = (
  <>
    <rect x="2" y="2" width="96" height="96" rx="8" fill="#d9b86c" />
    <rect x="12" y="12" width="76" height="76" rx="4" fill="#b5523f" />
    <rect x="24" y="24" width="52" height="52" rx="4" fill="#e6cf95" />
  </>
);

const Board = (
  <>
    <rect x="3" y="10" width="94" height="68" rx="5" fill="#2b3044" />
    <rect x="9" y="16" width="82" height="56" rx="2" fill="#f4f6fb" />
    <path
      d="M18 56l18-18 14 10 26-22"
      stroke="#3b82f6"
      strokeWidth="5"
      fill="none"
    />
  </>
);

const Box = <rect x="10" y="20" width="80" height="70" rx="8" fill="#a9794f" />;

// The kind comes from the backend, we match it by name
const SHAPES: [RegExp, ReactNode][] = [
  [/desk|table/, Desk],
  [/chair|seat/, Chair],
  [/sofa|couch/, Sofa],
  [/plant|tree/, Plant],
  [/rug|carpet/, Rug],
  [/board|screen|tv/, Board],
];

const Furniture = ({ kind }: { kind: string }) => {
  const shape = SHAPES.find(([name]) => name.test(kind))?.[1] ?? Box;

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="h-full w-full drop-shadow-md"
    >
      {shape}
    </svg>
  );
};

export default Furniture;
