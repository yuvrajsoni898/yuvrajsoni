1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55
56
57
58
59
60
61
62
63
64
65
66
67
68
69
70
71
72
73
74
75
76
77
78
79
80
81
82
83
84
85
86
87
88
89
90
91
92
93
94
95
96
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
