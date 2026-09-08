import { useEffect, useState } from "react";
import gokuImg from "@/assets/goku.jpg";

const EYES = [
  { cx: 43.5, cy: 42.8, r: 1.9 },
  { cx: 56.5, cy: 42.8, r: 1.9 },
];

export function GokuBackdrop() {
  const [pupils, setPupils] = useState({ x: 0, y: 0 });
  const MAX_OFFSET = 7;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setPupils({ x: nx * MAX_OFFSET, y: ny * MAX_OFFSET });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-1/2 top-1/2 z-0 aspect-square w-[min(120vh,120vw)] -translate-x-1/2 -translate-y-1/2 opacity-25"
      aria-hidden="true"
    >
      <img
        src={gokuImg}
        alt=""
        width={1024}
        height={1024}
        className="h-full w-full object-contain mix-blend-screen"
      />
      {EYES.map((eye, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#042f2c]"
          style={{
            left: `${eye.cx}%`,
            top: `${eye.cy}%`,
            width: `${eye.r}%`,
            height: `${eye.r}%`,
            transform: `translate(-50%, -50%) translate(${pupils.x}px, ${pupils.y}px)`,
            transition: "transform 120ms ease-out",
          }}
        />
      ))}
    </div>
  );
}
