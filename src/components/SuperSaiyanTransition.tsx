import { useEffect, useState } from "react";
import gokuImg from "@/assets/goku.jpg";
import gokuSsjImg from "@/assets/goku-ssj.jpg";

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

        {/* Goku charging up, then bursting into Super Saiyan */}
        <div
          className="absolute left-1/2 top-1/2 aspect-square w-[min(78vh,78vw)] -translate-x-1/2 -translate-y-1/2"
          style={{
            transform: `translate(-50%, -50%) scale(${gold ? 1.08 : 0.94})`,
            transition: "transform 500ms ease-out",
          }}
        >
          <img
            src={gokuImg}
            alt=""
            width={1024}
            height={1024}
            className="absolute inset-0 h-full w-full object-contain"
            style={{
              opacity: gold ? 0 : 1,
              transition: "opacity 350ms ease-in",
              filter: "brightness(0.85) saturate(0.8)",
            }}
          />
          <img
            src={gokuSsjImg}
            alt=""
            width={1024}
            height={1024}
            className="absolute inset-0 h-full w-full object-contain"
            style={{
              opacity: gold ? 1 : 0,
              transition: "opacity 350ms ease-out",
              filter: "brightness(1.25) saturate(1.3) drop-shadow(0 0 40px #ffd54a)",
            }}
          />
        </div>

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
