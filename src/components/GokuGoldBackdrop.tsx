import gokuImg from "@/assets/goku.jpg";

export function GokuGoldBackdrop() {
  return (
    <img
      src={gokuImg}
      alt=""
      aria-hidden="true"
      width={1024}
      height={1024}
      className="pointer-events-none fixed left-1/2 top-1/2 z-0 aspect-square w-[min(110vh,110vw)] -translate-x-1/2 -translate-y-1/2 object-contain opacity-20 mix-blend-screen"
      style={{ filter: "sepia(1) saturate(3) hue-rotate(-10deg) brightness(1.2)" }}
    />
  );
}
