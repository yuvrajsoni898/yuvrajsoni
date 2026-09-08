const BLACK_HAIR =
  "M100 8 C86 8 74 16 68 28 L58 16 L58 34 L44 26 L50 44 L34 42 L46 56 L36 64 C40 50 44 44 44 44 C40 60 44 72 50 78 L150 78 C156 72 160 60 156 44 C156 44 160 50 164 64 L154 56 L166 42 L150 44 L156 26 L142 34 L142 16 L132 28 C126 16 114 8 100 8 Z";

const GOLD_HAIR =
  "M100 0 C88 0 78 6 72 16 L54 -2 L58 26 L34 12 L46 38 L20 32 L40 52 L16 56 L44 68 C40 52 44 44 44 44 C40 60 44 72 50 80 L150 80 C156 72 160 60 156 44 C156 44 160 52 156 68 L184 56 L160 52 L180 32 L154 38 L166 12 L142 26 L146 -2 L128 16 C122 6 112 0 100 0 Z";

export function GokuFigure({ gold }: { gold: boolean }) {
  const hairFill = gold ? "#ffd54a" : "#141414";
  const hairStroke = gold ? "#fff3c4" : "#2a2a2a";
  const eye = gold ? "#3ddc97" : "#1b1b1b";

  return (
    <svg
      viewBox="0 0 200 300"
      className="h-full w-full"
      style={{
        filter: gold
          ? "drop-shadow(0 0 26px #ffd54a) drop-shadow(0 0 60px #ffb200)"
          : "drop-shadow(0 0 14px rgba(103,232,249,0.5))",
        transition: "filter 350ms ease-out",
      }}
    >
      {/* legs */}
      <path d="M78 210 L74 288 L92 288 L96 214 Z" fill="#f2761f" />
      <path d="M122 210 L126 288 L108 288 L104 214 Z" fill="#f2761f" />
      <rect x="70" y="286" width="26" height="10" rx="3" fill="#1f3fa8" />
      <rect x="104" y="286" width="26" height="10" rx="3" fill="#1f3fa8" />

      {/* arms flexed down (power-up pose) */}
      <path d="M56 130 L34 176 L26 214 L44 218 L54 180 L72 146 Z" fill="#f2761f" />
      <path d="M144 130 L166 176 L174 214 L156 218 L146 180 L128 146 Z" fill="#f2761f" />
      <circle cx="35" cy="222" r="12" fill="#f5c99b" />
      <circle cx="165" cy="222" r="12" fill="#f5c99b" />
      <rect x="22" y="200" width="26" height="10" rx="4" fill="#1f3fa8" />
      <rect x="152" y="200" width="26" height="10" rx="4" fill="#1f3fa8" />

      {/* torso gi */}
      <path d="M62 118 L138 118 L134 216 L66 216 Z" fill="#f2761f" />
      {/* blue undershirt V */}
      <path d="M84 118 L100 156 L116 118 L106 114 L100 128 L94 114 Z" fill="#1f3fa8" />
      {/* belt */}
      <rect x="64" y="180" width="72" height="16" fill="#1f3fa8" />
      {/* neck */}
      <rect x="92" y="100" width="16" height="20" fill="#f5c99b" />

      {/* head */}
      <ellipse cx="100" cy="78" rx="30" ry="34" fill="#f9d3ab" />
      <ellipse cx="88" cy="78" rx="5" ry="7" fill={eye} />
      <ellipse cx="112" cy="78" rx="5" ry="7" fill={eye} />
      <path d="M78 66 L96 70" stroke="#3a2415" strokeWidth="4" strokeLinecap="round" />
      <path d="M122 66 L104 70" stroke="#3a2415" strokeWidth="4" strokeLinecap="round" />
      <path d="M88 96 Q100 106 112 96" stroke="#7a3b22" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* hair (cross-fade) */}
      <path
        d={BLACK_HAIR}
        fill={hairFill}
        stroke={hairStroke}
        strokeWidth="2"
        style={{ opacity: gold ? 0 : 1, transition: "opacity 250ms ease-in" }}
      />
      <path
        d={GOLD_HAIR}
        fill="#ffd54a"
        stroke="#fff3c4"
        strokeWidth="2"
        style={{ opacity: gold ? 1 : 0, transition: "opacity 250ms ease-out" }}
      />
    </svg>
  );
}
