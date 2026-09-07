import { useEffect } from "react";
import gokuImg from "@/assets/goku.jpg";

const SPARKS = Array.from({ length: 18 }, (_, i) => ({
  left: 4 + ((i * 37) % 92),
  delay: (i % 7) * 0.13,
  height: 30 + ((i * 17) % 70),
}));

export function SuperSaiyanTransition({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 1700);
    return () => window.clearTimeout(t);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#042f2c]" aria-hidden="true">
      <div className="ss-shake absolute inset-0">
        {/* golden aura pulses */}
        <div className="ss-aura absolute left-1/2 top-1/2 size-[60vmin] rounded-full bg-[radial-gradient(circle,rgba(255,214,84,0.75),rgba(255,140,0,0.25)_55%,transparent_70%)] blur-2xl" />
        <div
          className="ss-aura absolute left-1/2 top-1/2 size-[42vmin] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9),rgba(255,196,0,0.4)_60%,transparent_72%)] blur-xl"
          style={{ animationDelay: "0.35s" }}
        />
        <div className="ss-ring absolute left-1/2 top-1/2 size-[36vmin] rounded-full border-4 border-[#ffd54a]/70" />
        <div
          className="ss-ring absolute left-1/2 top-1/2 size-[36vmin] rounded-full border-2 border-white/60"
          style={{ animationDelay: "0.45s" }}
        />

        {/* Goku charging up */}
        <img
          src={gokuImg}
          alt=""
          width={1024}
          height={1024}
          className="ss-goku absolute left-1/2 top-1/2 aspect-square w-[min(80vh,80vw)] -translate-x-1/2 -translate-y-1/2 object-contain mix-blend-screen"
        />

        {/* rising energy sparks */}
        {SPARKS.map((s, i) => (
          <span
            key={i}
            className="ss-rise absolute bottom-0 w-[3px] rounded-full bg-gradient-to-t from-transparent via-[#ffd54a] to-white"
            style={{
              left: `${s.left}%`,
              height: `${s.height}px`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* white-out flash into the next page */}
      <div className="ss-flash pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#fffbe8,#ffcf3f_45%,#ff9f1a_100%)]" />
    </div>
  );
}
