// Simple isometric "office" drawn with SVG.
// To use the real illustration: replace this <svg> with <Image src="/images/office.png" ... />
const OfficeIllustration = () => (
  <svg viewBox="0 0 400 300" className="size-full" aria-hidden="true">
    <defs>
      <linearGradient id="office-floor" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f3f0ff" />
        <stop offset="1" stopColor="#cfc8ff" />
      </linearGradient>
      <linearGradient id="office-ring" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8b6cff" />
        <stop offset="1" stopColor="#1fd1ff" />
      </linearGradient>
    </defs>

    {/* floor + thickness */}
    <polygon points="200,60 360,140 200,220 40,140" fill="url(#office-floor)" />
    <polygon points="40,140 200,220 200,240 40,160" fill="#2b2275" />
    <polygon points="360,140 200,220 200,240 360,160" fill="#1f1a5c" />

    {/* rooms */}
    <polygon points="200,85 270,120 200,155 130,120" fill="#ffffff" opacity="0.85" />
    <polygon points="110,140 150,160 110,180 70,160" fill="#e3deff" />
    <polygon points="290,140 330,160 290,180 250,160" fill="#e3deff" />
    <polygon points="200,170 235,188 200,206 165,188" fill="#d8d2ff" />

    {/* the "C" in the middle */}
    <path
      d="M 212 108 A 15 15 0 1 0 212 132"
      fill="none"
      stroke="url(#office-ring)"
      strokeWidth="7"
      strokeLinecap="round"
    />
  </svg>
);

export default OfficeIllustration;
