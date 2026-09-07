import { useEffect, useState } from "react";

const SPARKS = Array.from({ length: 22 }, (_, i) => ({
  left: 3 + ((i * 41) % 94),
  delay: (i % 8) * 0.11,
  height: 26 + ((i * 23) % 80),
}));

const DEBRIS = Array.from({ length: 14 }, (_, i) => ({
  left: 8 + ((i * 53) % 84),
  delay: (i % 6) * 0.18,
  size: 4 + ((i * 7) % 9),
}));

const DURATION = 2400;

export function SuperSaiyanTransition({ onDone }: { onDone: () => void }) {
  const [gold, setGold] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setGold(true), 950);
    const t2 = window.setTimeout(onDone, DURATION);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone]);

  const aura = gold ? "#ffd54a" : "#67e8f9";

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#03211f]" aria-hidden="true">
      <div className="ss-shake absolute inset-0">
        {/* ground glow */}
        <div
          className="ss-glow-pulse absolute left-1/2 top-[78%] h-[26vmin] w-[70vmin] rounded-[50%] blur-2xl"
          style={{ background: `radial-gradient(circle, ${aura}aa, transparent 70%)` }}
        />

        {/* aura flame columns behind the figure */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="ss-flame absolute bottom-[14%] left-1/2 origin-bottom rounded-[50%_50%_45%_45%/70%_70%_30%_30%] blur-2xl"
            style={{
              width: `${34 - i * 9}vmin`,
              height: `${72 - i * 16}vmin`,
              background: `linear-gradient(to top, ${aura}, ${gold ? "#fff3c4" : "#d6fef2"})`,
              opacity: 0.55 - i * 0.1,
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}

        {/* the fighter */}
        <svg
          viewBox="0 0 200 300"
          className="absolute left-1/2 top-1/2 h-[68vmin] -translate-x-1/2 -translate-y-1/2"
          style={{ filter: `drop-shadow(0 0 26px ${aura})` }}
        >
          <defs>
            <linearGradient id="ssGi" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff9f1a" />
              <stop offset="100%" stopColor="#e2620b" />
            </linearGradient>
            <linearGradient id="ssHairGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff6c9" />
              <stop offset="60%" stopColor="#ffd54a" />
              <stop offset="100%" stopColor="#ffa412" />
            </linearGradient>
          </defs>

          {/* legs */}
          <path d="M84 196 l-8 74 h16 l10 -56 8 56 h16 l-8 -74z" fill="url(#ssGi)" />
          {/* torso */}
          <path d="M78 120 q22 -10 44 0 l8 78 q-30 10 -60 0z" fill="url(#ssGi)" />
          {/* belt */}
          <rect x="76" y="164" width="48" height="12" rx="3" fill="#1d4ed8" opacity="0.85" />
          {/* arms clenched down */}
          <path d="M78 124 l-20 42 8 22 12 -6 -4 -20 12 -28z" fill="url(#ssGi)" />
          <path d="M122 124 l20 42 -8 22 -12 -6 4 -20 -12 -28z" fill="url(#ssGi)" />
          {/* neck + head */}
          <rect x="94" y="98" width="12" height="14" fill="#f3c08a" />
          <ellipse cx="100" cy="86" rx="22" ry="25" fill="#f3c08a" />
          {/* eyes */}
          <ellipse cx="92" cy="84" rx="3" ry="4" fill={gold ? "#1f7a5a" : "#0b3b38"} />
          <ellipse cx="108" cy="84" rx="3" ry="4" fill={gold ? "#1f7a5a" : "#0b3b38"} />
          <path d="M84 76 l14 4 M116 76 l-14 4" stroke="#0b3b38" strokeWidth="3" strokeLinecap="round" />
          {/* mouth - shouting */}
          <ellipse cx="100" cy="98" rx="7" ry="6" fill="#5b1f1f" />

          {/* hair: black -> gold */}
          {!gold && (
            <path
              className="ss-hair-out"
              d="M100 58 l-10 -18 -2 16 -14 -14 2 18 -14 -6 8 16 q30 -14 60 0 l8 -16 -14 6 2 -18 -14 14 -2 -16z"
              fill="#12100f"
            />
          )}
          {gold && (
            <path
              className="ss-hair-in"
              d="M100 34 l-9 -26 -6 22 -16 -26 -1 28 -20 -18 8 26 -20 -6 14 22 q34 -18 70 0 l14 -22 -20 6 8 -26 -20 18 -1 -28 -16 26 -6 -22z"
              fill="url(#ssHairGold)"
              style={{ transformOrigin: "100px 60px" }}
            />
          )}
        </svg>

        {/* lightning bolts once gold */}
        {gold &&
          [0, 1, 2].map((i) => (
            <svg
              key={i}
              viewBox="0 0 40 120"
              className="ss-bolt absolute h-[40vmin]"
              style={{
                left: `${34 + i * 16}%`,
                top: `${14 + i * 8}%`,
                animationDelay: `${i * 0.22}s`,
                filter: "drop-shadow(0 0 8px #ffd54a)",
              }}
            >
              <path
                d="M22 0 L8 52 L20 50 L6 120 L34 46 L20 48z"
                fill="#fffbe8"
                opacity="0.95"
              />
            </svg>
          ))}

        {/* rising energy sparks */}
        {SPARKS.map((s, i) => (
          <span
            key={i}
            className="ss-rise absolute bottom-0 w-[3px] rounded-full"
            style={{
              left: `${s.left}%`,
              height: `${s.height}px`,
              background: `linear-gradient(to top, transparent, ${aura}, #ffffff)`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}

        {/* floating rubble */}
        {DEBRIS.map((d, i) => (
          <span
            key={i}
            className="ss-debris absolute bottom-0 rounded-[3px] bg-foam/40"
            style={{
              left: `${d.left}%`,
              width: `${d.size}px`,
              height: `${d.size}px`,
              animationDelay: `${d.delay}s`,
            }}
          />
        ))}
      </div>

      {/* white-out flash into the next page */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#fffbe8,#ffcf3f_45%,#ff9f1a_100%)] opacity-0"
        style={{ animation: `ssFlash ${DURATION}ms ease-in forwards` }}
      />
    </div>
  );
}
