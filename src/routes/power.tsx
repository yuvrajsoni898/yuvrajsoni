import { createFileRoute, Link } from "@tanstack/react-router";
import gokuImg from "@/assets/goku.jpg";

export const Route = createFileRoute("/power")({
  head: () => ({
    meta: [
      { title: "Power Up — Yuvraj Soni's Skills & Goals" },
      {
        name: "description",
        content:
          "The Super Saiyan side of Yuvraj Soni: skills he is training, current projects and goals for his B.Tech journey.",
      },
      { property: "og:title", content: "Power Up — Yuvraj Soni's Skills & Goals" },
      {
        property: "og:description",
        content:
          "The Super Saiyan side of Yuvraj Soni: skills he is training, current projects and goals for his B.Tech journey.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PowerPage,
});

const SKILLS = [
  { name: "HTML & CSS", level: 80 },
  { name: "JavaScript", level: 65 },
  { name: "React", level: 55 },
  { name: "Python", level: 60 },
  { name: "C Programming", level: 70 },
];

const GOALS = [
  {
    tag: "Level 1",
    title: "Build & ship",
    text: "Finish small web projects end to end and put every one of them online.",
  },
  {
    tag: "Level 2",
    title: "Compete",
    text: "Join college hackathons and coding contests with a proper team.",
  },
  {
    tag: "Level 3",
    title: "Internship",
    text: "Land a summer internship where I can learn from real developers.",
  },
];

function PowerPage() {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden font-display"
      style={{
        background:
          "radial-gradient(120% 90% at 50% -10%, #1a1408 0%, #08403a 45%, #042f2c 100%)",
      }}
    >
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[70vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,207,63,0.35),transparent_65%)] blur-3xl" />
      <img
        src={gokuImg}
        alt=""
        aria-hidden="true"
        width={1024}
        height={1024}
        className="pointer-events-none fixed left-1/2 top-1/2 z-0 aspect-square w-[min(110vh,110vw)] -translate-x-1/2 -translate-y-1/2 object-contain opacity-20 mix-blend-screen"
        style={{ filter: "sepia(1) saturate(3) hue-rotate(-10deg) brightness(1.2)" }}
      />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-8 py-6">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#ffd54a]">
          Super Saiyan Mode
        </span>
        <Link
          to="/"
          className="rounded-full border border-[#ffd54a]/40 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-foam/80 transition hover:text-[#ffd54a]"
        >
          Back home
        </Link>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <section className="float-in py-10">
          <h1 className="text-5xl font-bold leading-[1.05] text-foam sm:text-6xl">
            Powering up my <span className="text-[#ffd54a]">skills</span>
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-foam/70">
            Every training arc starts small. Here is what I am levelling up right now as a
            first-year B.Tech student, and where I want this to go next.
          </p>
        </section>

        <section className="float-in mt-4" style={{ animationDelay: ".15s" }}>
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-2xl font-semibold text-foam">Training levels</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-[#ffd54a]/50 to-transparent" />
          </div>
          <div className="grid gap-4 rounded-3xl border border-[#ffd54a]/20 bg-foam/5 p-6 backdrop-blur-sm">
            {SKILLS.map((s) => (
              <div key={s.name}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-foam/85">{s.name}</span>
                  <span className="font-mono text-xs text-[#ffd54a]">{s.level}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-foam/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-aqua via-[#ffd54a] to-[#ff9f1a]"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="float-in mt-10" style={{ animationDelay: ".3s" }}>
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-2xl font-semibold text-foam">Next arcs</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-[#ffd54a]/50 to-transparent" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {GOALS.map((g) => (
              <div
                key={g.title}
                className="rounded-2xl border border-[#ffd54a]/20 bg-foam/5 p-5 backdrop-blur-sm"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#ffd54a]">
                  {g.tag}
                </p>
                <p className="mt-2 font-medium text-foam">{g.title}</p>
                <p className="mt-1 text-sm text-foam/60">{g.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
