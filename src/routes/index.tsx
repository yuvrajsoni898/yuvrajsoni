import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import gokuImg from "@/assets/goku.jpg";
import profileImg from "@/assets/profile.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aarav Rathi — B.Tech 1st Year Portfolio" },
      {
        name: "description",
        content:
          "Personal portfolio of Aarav Rathi, a first-year B.Tech student: intro, hobbies, favourite games and social links.",
      },
      { property: "og:title", content: "Aarav Rathi — B.Tech 1st Year Portfolio" },
      {
        property: "og:description",
        content:
          "Personal portfolio of Aarav Rathi, a first-year B.Tech student: intro, hobbies, favourite games and social links.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EYES = [
  { left: "43.5%", top: "42.5%" },
  { left: "56.5%", top: "42.5%" },
];

function GokuBackdrop() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.42;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const max = 7;
      const k = Math.min(dist, 400) / 400;
      setOffset({ x: (dx / dist) * max * k, y: (dy / dist) * max * k });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={wrapRef}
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
          className="absolute size-[1.6%] rounded-full bg-brand shadow-[0_0_18px_4px_rgba(45,212,191,0.7)]"
          style={{
            left: eye.left,
            top: eye.top,
            transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
            transition: "transform 120ms ease-out",
          }}
        />
      ))}
    </div>
  );
}

function Index() {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden font-display"
      style={{
        background:
          "radial-gradient(120% 90% at 50% -10%, #0a4a44 0%, #063633 45%, #042f2c 100%)",
      }}
    >
      <div className="caustic pointer-events-none absolute inset-0 opacity-70" />
      <div className="drift-1 pointer-events-none absolute -left-24 -top-40 h-[520px] w-[520px] rounded-full bg-aqua/20 blur-3xl" />
      <div className="drift-2 pointer-events-none absolute -right-32 top-1/3 h-[560px] w-[560px] rounded-full bg-glow/15 blur-3xl" />
      <GokuBackdrop />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-full bg-glow/20 font-mono text-sm text-glow">
            AR
          </div>
          <span className="font-medium tracking-wide text-foam/90">Aarav Rathi</span>
        </div>
        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-foam/60 sm:flex">
          <a className="transition hover:text-glow" href="#home">
            Home
          </a>
          <a className="transition hover:text-glow" href="#about">
            About
          </a>
          <a className="transition hover:text-glow" href="#connect">
            Connect
          </a>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <section
          id="home"
          className="grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="float-in">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-glow">
              B.Tech · Year 1 · Portfolio
            </p>
            <h1 className="text-5xl font-bold leading-[1.02] text-foam sm:text-6xl">
              Aarav Rathi
            </h1>
            <p className="mt-3 text-lg font-medium text-aqua">
              School of Computing · Auresh Institute of Technology
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-foam/70">
              First-year engineering student building small, curious things — clean
              interfaces, a few hackathons, and a portfolio that keeps moving like water.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {["Computer Science", "Web Dev", "Anime & games"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-glow/20 bg-foam/5 px-4 py-2 text-sm text-foam/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div
            className="float-in relative grid place-items-center"
            style={{ animationDelay: ".15s" }}
          >
            <div className="glass-ring relative grid size-72 place-items-center p-3 sm:size-80">
              <img
                src={profileImg}
                alt="Portrait of Aarav Rathi"
                width={816}
                height={816}
                className="aspect-square w-full rounded-full object-cover"
              />
            </div>
            <div className="absolute bottom-2 right-2 rounded-full border border-glow/30 bg-glow/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-glow">
              Eyes track cursor
            </div>
          </div>
        </section>

        <section id="about" className="mt-8">
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-2xl font-semibold text-foam">About the fun side</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-glow/40 to-transparent" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                tag: "Hobby",
                title: "Anime & manga",
                text: "Weekly Dragon Ball marathon, sketching power-ups in the margins.",
              },
              {
                tag: "Favourite game",
                title: "Dragon Ball FighterZ",
                text: "Goku main, ranked grind, endless combo practice.",
              },
              {
                tag: "Side quest",
                title: "Cafe sketching",
                text: "Turning characters into little ink doodles between lectures.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-glow/15 bg-foam/5 p-5 backdrop-blur-sm"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-glow">
                  {c.tag}
                </p>
                <p className="mt-2 font-medium text-foam">{c.title}</p>
                <p className="mt-1 text-sm text-foam/60">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="connect" className="mt-8">
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-2xl font-semibold text-foam">Connect with me</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-glow/40 to-transparent" />
          </div>
          <div className="rounded-3xl border border-glow/15 bg-foam/5 p-6 backdrop-blur-sm">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  code: "IG",
                  name: "Instagram",
                  handle: "@mr.yuvraj_marwadi",
                  href: "https://instagram.com/",
                  tone: "text-glow bg-glow/15",
                },
                {
                  code: "IN",
                  name: "LinkedIn",
                  handle: "in/yuvraj-soni",
                  href: "https://linkedin.com/",
                  tone: "text-aqua bg-aqua/15",
                },
                {
                  code: "SN",
                  name: "Snapchat",
                  handle: "yuvraj_soni898",
                  href: "https://snapchat.com/",
                  tone: "text-ember bg-ember/15",
                },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-glow/15 bg-brand-2/40 p-4 transition hover:bg-brand-2/60"
                >
                  <div
                    className={`grid size-10 place-items-center rounded-lg font-mono ${s.tone}`}
                  >
                    {s.code}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foam">{s.name}</p>
                    <p className="text-xs text-foam/50">{s.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
