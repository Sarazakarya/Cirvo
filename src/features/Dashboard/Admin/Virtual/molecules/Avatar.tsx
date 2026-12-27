// Virtual/atoms/Avatar.tsx
export type Direction = "up" | "down" | "left" | "right";

interface Props {
  name: string;
  direction: Direction;
  walking: boolean;
  color?: string;
  skin?: string;
  hair?: string;
}

const css = `
@keyframes step { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
@keyframes bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-2px) } }
.walking .body { animation: bob .3s infinite }
.walking .foot { animation: step .3s infinite }
.walking .foot-right { animation-delay: .15s }
`;

const Avatar = ({
  name,
  direction,
  walking,
  color = "#7c6cf5",
  skin = "#eac09a",
  hair = "#7a4a24",
}: Props) => (
  <div className={`flex flex-col items-center ${walking ? "walking" : ""}`}>
    <style>{css}</style>

    <span className="mb-1 flex items-center gap-1.5 rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-white">
      <span className="size-2 rounded-full border border-white bg-green-500" />
      {name}
    </span>

    <svg width="40" height="54" viewBox="0 0 40 54">
      {/* shadow */}
      <ellipse cx="20" cy="50" rx="13" ry="3" fill="#000" opacity=".2" />

      {/* feet */}
      <ellipse className="foot" cx="14" cy="48" rx="5" ry="3" fill="#2d2547" />
      <ellipse
        className="foot foot-right"
        cx="26"
        cy="48"
        rx="5"
        ry="3"
        fill="#2d2547"
      />

      <g className="body">
        {/* arms and shirt */}
        <rect x="6" y="28" width="6" height="14" rx="3" fill={skin} />
        <rect x="28" y="28" width="6" height="14" rx="3" fill={skin} />
        <rect x="10" y="26" width="20" height="20" rx="8" fill={color} />

        {/* head */}
        <circle cx="20" cy="17" r="13" fill={skin} />

        {direction === "up" ? (
          <path d="M7 17a13 13 0 0 1 26 0v13q-13 6-26 0Z" fill={hair} />
        ) : (
          <>
            <path d="M7 17a13 13 0 0 1 26 0q-13-9-26 0Z" fill={hair} />
            <g
              transform={`translate(${direction === "left" ? -4 : direction === "right" ? 4 : 0} 0)`}
              fill="#2d2547"
            >
              <circle cx="16" cy="19" r="1.8" />
              <circle cx="24" cy="19" r="1.8" />
            </g>
          </>
        )}
      </g>
    </svg>
  </div>
);

export default Avatar;
