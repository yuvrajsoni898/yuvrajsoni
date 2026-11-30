import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { SuperSaiyanTransition } from "@/components/SuperSaiyanTransition";
import { GokuBackdrop } from "@/components/GokuBackdrop";
import profileAsset from "@/assets/profile-yuvraj.jpg.asset.json";
const profileImg = profileAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yuvraj Soni — B.Tech 1st Year Portfolio" },
      {
        name: "description",
        content:
          "Personal portfolio of Yuvraj Soni, a first-year B.Tech student: intro, hobbies, favourite games and social links.",
      },
      { property: "og:title", content: "Yuvraj Soni — B.Tech 1st Year Portfolio" },
      {
        property: "og:description",
        content:
          "Personal portfolio of Yuvraj Soni, a first-year B.Tech student: intro, hobbies, favourite games and social links.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});




function Index() {
  const navigate = useNavigate();
  const [powering, setPowering] = useState(false);
  const armed = useRef(false);

  // Load the Botpress chatbot scripts once when the page mounts.
  useEffect(() => {
    const injectScriptId = "botpress-webchat-inject";
    const configScriptId = "botpress-webchat-config";

    if (!document.getElementById(injectScriptId)) {
      const injectScript = document.createElement("script");
      injectScript.id = injectScriptId;
      injectScript.src = "https://cdn.botpress.cloud/webchat/v5.0/inject.js";
      injectScript.async = true;
      document.body.appendChild(injectScript);
    }

    if (!document.getElementById(configScriptId)) {
      const configScript = document.createElement("script");
      configScript.id = configScriptId;
      configScript.src = "https://files.bpcontent.cloud/2026/10/03/05/20261003050742-PVX0RJ8E.js";
      configScript.defer = true;
      document.body.appendChild(configScript);
    }
  }, []);

  useEffect(() => {
    if (powering) return;
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 40;
      if (!atBottom) {
        armed.current = false;
        return;
      }
      if (armed.current) return;
      armed.current = true;
      setPowering(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [powering]);

  const goNext = useCallback(() => {
    navigate({ to: "/power" });
  }, [navigate]);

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
            YS
          </div>
          <span className="font-medium tracking-wide text-foam/90">Yuvraj Soni</span>
        </div>
        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-foam/60 sm:flex">
          <a className="transition hover:text-glow" href="#home">
            Home
          </a>
          <a className="transition hover:text-glow" href="#about">
            About
          </a>
          <a className="transition hover:text-glow" href="#education">
            Education
          </a>
          <a className="transition hover:text-glow" href="#achievements">
            Achievements
          </a>
          <a className="transition hover:text-glow" href="#connect">
            Connect
          </a>
        </nav>
      </header>

      <div className="fixed left-4 top-24 z-20 flex flex-col gap-2">
        <a
          href="/resume.pdf"
          download="Yuvraj_Soni_Resume.pdf"
          className="glass-ring rounded-xl px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-glow transition hover:bg-glow/10"
        >
          ⬇ Resume
        </a>
        <a
          href="/certificate.pdf"
          download="Yuvraj_Soni_Certificate.pdf"
          className="glass-ring rounded-xl px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-glow transition hover:bg-glow/10"
        >
          ⬇ Certificate
        </a>
      </div>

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
              Yuvraj Soni
            </h1>
            <p className="mt-3 text-lg font-medium text-aqua">
              B.Tech · JECRC University, Jaipur
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-foam/70">
              First-year engineering student building small, curious things — clean
              interfaces, a few hackathons, and a portfolio that keeps moving like water.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {["Computer Science", "web", "Anime & games"].map((t) => (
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
                alt="Portrait of Yuvraj Soni"
                width={816}
                height={816}
                className="aspect-square w-full rounded-full object-cover"
              />
          </div>
        
          </div>
        </section>

        <section id="about" className="mt-8 min-h-[70svh] py-8">
          <div className="mb-4 flex items-center gap-4">
            <h2 className="text-2xl font-semibold text-foam">About me</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-glow/40 to-transparent" />
          </div>
          <div className="mb-6 rounded-2xl border border-glow/15 bg-foam/5 p-5 backdrop-blur-sm">
            <p className="leading-relaxed text-foam/75">
              Hey guyss, Yuvraj Soni this side. I am a motivated and enthusiastic B.Tech
              first-year student at JECRC University, Jaipur, with a strong interest in
              technology, programming, and problem-solving. As I begin my engineering
              journey, I am focused on developing a strong foundation in technical concepts
              while continuously improving my practical skills.
            </p>
            <p className="mt-3 leading-relaxed text-foam/75">
              I enjoy learning new technologies, working on programming projects, and
              exploring innovative ideas. I am a quick learner, adaptable, and committed to
              developing both my technical and communication skills. My goal is to gain
              valuable industry exposure, work on meaningful projects, and build a
              successful career in the technology field.
            </p>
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

        <section
          id="education"
          className="relative mt-8 flex min-h-[70svh] flex-col justify-center py-12"
        >
          <div className="mb-8 flex items-center gap-4">
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-glow">
                02 / Education
              </p>
              <h2 className="text-3xl font-semibold text-foam">Where I’m learning</h2>
            </div>
            <span className="h-px flex-1 bg-gradient-to-r from-glow/40 to-transparent" />
          </div>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <p className="max-w-md leading-relaxed text-foam/70">
              My engineering journey is taking shape through curiosity, consistent
              practice, and the foundations I’m building in my first year.
            </p>
            <div className="border-l border-glow/40 pl-6 sm:pl-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-glow">
                Current studies
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-foam">
                JECRC University
              </h3>
              <p className="mt-2 text-aqua">B.Tech · First year</p>
              <p className="mt-1 text-sm text-foam/55">Jaipur, India</p>
            </div>
          </div>
        </section>

        <section
          id="achievements"
          className="relative mt-8 flex min-h-[70svh] flex-col justify-center py-12"
        >
          <div className="mb-8 flex items-center gap-4">
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-glow">
                03 / Achievements
              </p>
              <h2 className="text-3xl font-semibold text-foam">Milestones</h2>
            </div>
            <span className="h-px flex-1 bg-gradient-to-r from-glow/40 to-transparent" />
          </div>
          <div className="max-w-3xl border-y border-glow/20 py-8 sm:py-10">
            <p className="text-xl font-medium text-aqua">How I’m building my achievement story</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-foam/70">
              I’m at the start of my B.Tech journey, focusing on steady learning and
              turning new ideas into practical work. I’ll share verified milestones here
              as they happen.
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Learn",
                  text: "Strengthen my programming and problem-solving foundations.",
                },
                {
                  step: "02",
                  title: "Build",
                  text: "Turn what I learn into useful projects and experiences.",
                },
                {
                  step: "03",
                  title: "Share",
                  text: "Add completed projects, certificates, awards, and event results.",
                },
              ].map((item) => (
                <div key={item.step} className="border-t border-glow/20 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-glow">
                    {item.step} / {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foam/65">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="connect" className="mt-8">
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-2xl font-semibold text-foam">Connect with me</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-glow/40 to-transparent" />
          </div>
          <div className="rounded-3xl border border-glow/15 bg-foam/5 p-6 backdrop-blur-sm">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                {
                  code: "GH",
                  name: "GitHub",
                  handle: "github.com/yuvrajsoni898",
                  href: "https://github.com/yuvrajsoni-08",
                  tone: "text-foam bg-foam/10",
                },
                {
                  code: "▲",
                  name: "Vercel",
                  handle: "vercel.com/yuvrajsoni898",
                  href: "https://vercel.com/",
                  tone: "text-glow bg-glow/15",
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

        <div className="mt-14 flex flex-col items-center gap-2 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-glow">
            Scroll down to power up
          </span>
          <span className="animate-bounce text-2xl text-foam/60">↓</span>
        </div>
      </main>

      {powering && <SuperSaiyanTransition onDone={goNext} />}
    </div>
  );
}
