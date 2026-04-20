import Link from "next/link";
import { LANGUAGES, PLANS } from "@/lib/types";
import { Wordmark, ReelMark } from "@/components/brand";

export default function HomePage() {
  return (
    <div className="relative z-10">
      <Welcome />
      <TopBar />
      <Hero />
      <Marquee />
      <CallSheet />
      <Cast />
      <Editions />
      <FAQ />
      <Colophon />
    </div>
  );
}

function Welcome() {
  return (
    <div className="welcome-bar text-center py-2.5 text-sm flex items-center justify-center gap-3 flex-wrap px-4">
      <span className="inline-block h-2 w-2 rounded-full animate-pulse" style={{ background: "var(--yellow)" }} />
      <span className="font-semibold tracking-wide">Welcome to set.</span>
      <span style={{ color: "oklch(85% 0.018 78)" }}>Spring '26 release — dub in 30 languages, free first take, no card.</span>
      <Link href="/signup">Try it free →</Link>
    </div>
  );
}

function TopBar() {
  return (
    <header className="rule-b sticky top-0 z-40 bg-paper/85 backdrop-blur">
      <div className="mx-auto max-w-[1200px] px-6 h-14 flex items-center justify-between">
        <Wordmark />
        <nav className="hidden md:flex items-center gap-8 label">
          <a href="#how-it-works" className="hover:text-ink">How it works</a>
          <a href="#languages" className="hover:text-ink">Languages</a>
          <a href="#pricing" className="hover:text-ink">Pricing</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="label hover:text-ink">Sign in</Link>
          <Link href="/signup" className="btn">Start a take →</Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="rule-b">
      <div className="mx-auto max-w-[1200px] px-6 pt-10 pb-14">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div className="flex items-center gap-6 flex-wrap">
            <span className="ticket">
              <span className="font-display font-extrabold" style={{ fontStretch: "85%" }}>☆</span>
              <span className="label" style={{ color: "var(--yellow-ink)" }}>Hello, director</span>
            </span>
            <span className="label">Vol. I · 2026</span>
            <span className="label">Studio Edition</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="stamp">Now Casting</span>
            <span className="label">30 languages · take one</span>
          </div>
        </div>

        <h1 className="h-display max-w-[15ch]">
          One upload.
          <br />
          <span className="relative inline-block">
            Thirty languages.
            <span className="absolute -bottom-1 left-0 right-0 h-3 bg-yellow -z-10" style={{ marginLeft: "-0.05em", marginRight: "-0.05em" }} />
          </span>
          <span className="inline-block ml-3 align-middle text-red" style={{ transform: "translateY(-0.05em)" }}>·</span>
          <br />
          Cut by <span className="text-red">tomorrow.</span>
        </h1>

        <div className="mt-10 grid lg:grid-cols-[3fr_4fr] gap-10 items-end">
          <div className="prose-narrow">
            <p className="lede">
              Hi — we're <strong>Spool</strong>, the dubbing studio for the internet.
              Drop in any video. We'll clone your voice, translate the script, and lip-sync
              every frame. By morning your channel sounds like you shot it twice.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/signup" className="btn-yellow">Dub your first video — it's free →</Link>
              <a href="#how-it-works" className="btn-ghost">See how it works</a>
            </div>
            <p className="mt-4 label">No card · 1 free take · audited by humans</p>
          </div>

          <PosterFrame />
        </div>
      </div>
    </section>
  );
}

function PosterFrame() {
  const langs = ["EN", "ES", "HI", "PT", "FR", "DE", "JA", "KO", "ZH", "AR"];
  return (
    <figure className="border border-ink bg-paper-2 relative overflow-hidden">
      <div className="flex items-stretch border-b border-ink">
        <div className="flex-1 px-4 py-2.5 flex items-center justify-between bg-paper">
          <div className="flex items-center gap-3 label">
            <span>Production</span>
            <span className="opacity-40">/</span>
            <span className="text-ink">SPOOL</span>
          </div>
          <div className="flex items-center gap-2 label">
            <span>Take</span>
            <span className="text-ink">01</span>
            <span className="opacity-40">·</span>
            <span>Roll</span>
            <span className="text-ink">A</span>
          </div>
        </div>
        <div className="grid grid-cols-6 w-44 border-l border-ink">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="border-r border-ink last:border-r-0"
              style={{ background: i % 2 ? "var(--ink)" : "var(--yellow)" }}
            />
          ))}
        </div>
      </div>

      <div className="aspect-[16/10] relative bg-ink overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="font-display text-paper font-extrabold leading-none"
            style={{ fontSize: "min(28vw, 22rem)", fontStretch: "75%", letterSpacing: "-0.05em" }}
          >
            30
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="rounded-full border border-paper/30" style={{ width: "70%", aspectRatio: "1" }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="rounded-full border border-paper/15" style={{ width: "92%", aspectRatio: "1" }} />
        </div>
        {(["tl", "tr", "bl", "br"] as const).map((c) => (
          <CropMark key={c} corner={c} />
        ))}
        <div className="absolute left-3 top-3 bottom-3 flex flex-col justify-between">
          {langs.map((l) => (
            <span
              key={l}
              className="font-display font-bold text-paper/70"
              style={{ fontStretch: "85%", fontSize: 12 }}
            >
              {l}
            </span>
          ))}
        </div>
        <span
          className="absolute bottom-3 right-3 font-display font-bold text-paper/80"
          style={{ fontStretch: "85%", fontSize: 12 }}
        >
          00:00:30:00
        </span>
      </div>

      <div className="h-3 perfs opacity-90" />
    </figure>
  );
}

function CropMark({ corner }: { corner: "tl" | "tr" | "bl" | "br" }) {
  const pos: Record<string, string> = {
    tl: "top-2 left-2",
    tr: "top-2 right-2",
    bl: "bottom-2 left-2",
    br: "bottom-2 right-2",
  };
  return (
    <div className={`absolute ${pos[corner]} h-4 w-4`}>
      <div className="absolute inset-x-0 top-1/2 h-px bg-paper/50" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-paper/50" />
    </div>
  );
}

function Marquee() {
  const items = [
    "AS SEEN ON YOUTUBE",
    "★",
    "10,438 TAKES SHIPPED THIS WEEK",
    "★",
    "WORKS WITH SPOTIFY",
    "★",
    "DUBBED ACROSS 6 CONTINENTS",
    "★",
    "LIP-SYNC IN 4K",
    "★",
    "PODCAST READY",
    "★",
    "MULTI-AUDIO ON YOUTUBE",
    "★",
    "BUILT FOR CREATORS",
    "★",
  ];
  return (
    <section className="rule-b bg-yellow text-yellow-ink overflow-hidden">
      <div
        className="marquee py-3 font-display font-extrabold text-lg"
        style={{ fontStretch: "85%", letterSpacing: "0.04em" }}
      >
        {[...items, ...items].map((it, i) => (
          <span key={i} className="whitespace-nowrap">{it}</span>
        ))}
      </div>
    </section>
  );
}

function CallSheet() {
  const scenes = [
    {
      n: "01",
      slug: "INT. STUDIO — UPLOAD",
      title: "You bring the footage.",
      body: "Drop an MP4 or paste a YouTube link. We auto-detect the source language and pull a clean voice sample.",
      time: "≈ 30 sec",
    },
    {
      n: "02",
      slug: "INT. STUDIO — CASTING",
      title: "Pick the languages.",
      body: "Spanish, Hindi, Portuguese — or all thirty. Spool transcribes, translates, and clones your voice for every one.",
      time: "≈ 4 min",
    },
    {
      n: "03",
      slug: "EXT. INTERNET — RELEASE",
      title: "Ship it everywhere.",
      body: "Download the cuts or push straight to YouTube as multi-language audio tracks. Same channel. Wider audience.",
      time: "1 click",
    },
  ];
  return (
    <section id="how-it-works" className="rule-b" style={{ background: "var(--cream-warm)" }}>
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid md:grid-cols-[1fr_3fr] gap-10 mb-14">
          <div>
            <span className="kicker label">Section II</span>
            <h2 className="h-display-md mt-3">How it works.</h2>
          </div>
          <p className="lede prose-narrow">
            A pipeline built for creators. No studio, no voice actors, no waiting weeks.
            Three steps, upload to global release.
          </p>
        </div>

        <ol>
          {scenes.map((s, i) => (
            <li
              key={s.n}
              className={
                "grid md:grid-cols-[120px_1fr_2fr_140px] gap-6 py-7 group transition-colors hover:bg-paper/60 -mx-3 px-3 " +
                (i !== 0 ? "border-t border-rule " : "")
              }
            >
              <div className="scene-num text-red">{s.n}</div>
              <div>
                <span className="label">{s.slug}</span>
              </div>
              <div>
                <h3 className="h-display-sm">{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.body}</p>
              </div>
              <div className="md:text-right label">{s.time}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Cast() {
  const extras = [
    "Bengali", "Polish", "Dutch", "Greek", "Swedish", "Tagalog",
    "Ukrainian", "Romanian", "Hebrew", "Czech", "Persian", "Punjabi",
    "Tamil", "Telugu", "Marathi",
  ];
  return (
    <section id="languages" className="rule-b bg-paper-2">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid md:grid-cols-[1fr_3fr] gap-10 mb-12">
          <div>
            <span className="kicker label">Section III</span>
            <h2 className="h-display-md mt-3">Languages we speak.</h2>
          </div>
          <p className="lede prose-narrow">
            Thirty languages. One voice — yours. Every dub uses the same cloned voice,
            with regional pronunciation reviewed by a native speaker.
          </p>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-2 mb-10">
          {LANGUAGES.map((l, i) => (
            <li
              key={l.code}
              className="flex items-baseline justify-between gap-3 border-b border-rule py-2.5 px-2 -mx-2 transition-colors hover:bg-yellow hover:text-yellow-ink"
            >
              <span className="flex items-baseline gap-3">
                <span
                  className="font-display font-bold text-ink-muted tabular-nums"
                  style={{ fontStretch: "85%" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="font-display font-bold text-ink text-lg"
                  style={{ fontStretch: "85%" }}
                >
                  {l.name}
                </span>
              </span>
              <span className="label">{l.code}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-5">
          <span className="label">Also featuring</span>
          <p className="text-right text-ink-soft text-sm">{extras.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}

function Editions() {
  return (
    <section id="pricing" className="rule-b">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid md:grid-cols-[1fr_3fr] gap-10 mb-12">
          <div>
            <span className="kicker label">Section IV</span>
            <h2 className="h-display-md mt-3">Choose a plan.</h2>
          </div>
          <p className="lede prose-narrow">
            Four plans. The free one is a real take, not a trial. Upgrade when your audience grows.
          </p>
        </div>

        <div className="grid md:grid-cols-4 border border-ink">
          {PLANS.map((p, i) => (
            <div
              key={p.id}
              className={
                "p-6 flex flex-col relative " +
                (i !== 0 ? "border-t md:border-t-0 md:border-l border-ink " : "") +
                (p.highlight ? "bg-red text-paper" : "")
              }
            >
              {p.highlight && (
                <span className="stamp absolute -top-3 right-4">Most popular</span>
              )}
              <div className="flex items-baseline justify-between">
                <span className="label">Plan {String(i + 1).padStart(2, "0")}</span>
                <span
                  className={
                    "font-display font-bold text-sm " +
                    (p.highlight ? "text-paper/70" : "text-ink-muted")
                  }
                  style={{ fontStretch: "85%" }}
                >
                  {p.id.toUpperCase()}
                </span>
              </div>
              <div
                className="mt-4 font-display font-extrabold leading-none"
                style={{
                  fontStretch: "75%",
                  fontSize: "3.5rem",
                  letterSpacing: "-0.03em",
                }}
              >
                ${p.price}
                <span
                  className={
                    "font-body font-medium text-sm align-top ml-1 " +
                    (p.highlight ? "text-paper/70" : "text-ink-muted")
                  }
                >
                  /mo
                </span>
              </div>
              <div
                className="font-display font-bold text-xl mt-1"
                style={{ fontStretch: "85%" }}
              >
                {p.name}
              </div>

              <ul
                className={
                  "mt-5 space-y-2 text-sm " +
                  (p.highlight ? "text-paper/90" : "text-ink-soft")
                }
              >
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className={p.highlight ? "text-paper" : "text-red"}>—</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/dashboard/new"
                className={
                  "mt-7 inline-flex items-center justify-center gap-2 font-semibold text-sm py-3 border " +
                  (p.highlight
                    ? "bg-paper text-ink border-paper hover:bg-yellow hover:border-yellow transition"
                    : "btn")
                }
              >
                {p.price === 0 ? "Start free" : "Choose this plan"} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const qs = [
    {
      q: "Will it really sound like me?",
      a: "Yes. We clone from the source video itself — no separate recording session. The first take is usually within an hour of approval-ready quality.",
    },
    {
      q: "How long does a video take?",
      a: "About five minutes for a ten-minute video, per language. Rendered in parallel.",
    },
    {
      q: "Can I publish to YouTube as multi-audio?",
      a: "Yes. One click pushes every language as an additional audio track on the same video.",
    },
    {
      q: "What about sponsor names and channel-specific words?",
      a: "Each project has a brand glossary. Tell us once how to pronounce 'Spool' or your sponsor — we keep it consistent across every dub.",
    },
  ];
  return (
    <section id="faq" className="rule-b" style={{ background: "var(--red-soft)" }}>
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid md:grid-cols-[1fr_3fr] gap-10 mb-10">
          <div>
            <span className="kicker label">Section V</span>
            <h2 className="h-display-md mt-3">Things people ask.</h2>
            <p className="mt-3 text-ink prose-narrow text-base">
              Got a different one? <a href="mailto:hello@spool.studio" className="underline underline-offset-4 decoration-2 decoration-red hover:decoration-ink">Drop us a line</a>.
            </p>
          </div>
        </div>
        <dl>
          {qs.map((it, i) => (
            <div
              key={i}
              className="grid md:grid-cols-[1fr_2fr] gap-6 py-6 border-t first:border-t-ink"
              style={{ borderTopColor: i === 0 ? "var(--ink)" : "oklch(80% 0.04 28)" }}
            >
              <dt
                className="font-display font-bold text-xl text-ink"
                style={{ fontStretch: "85%" }}
              >
                <span className="text-red mr-2">Q.</span>
                {it.q}
              </dt>
              <dd className="text-ink leading-snug">
                <span
                  className="font-display font-bold text-ink mr-2"
                  style={{ fontStretch: "85%" }}
                >
                  A.
                </span>
                {it.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Colophon() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <ReelMark size={28} />
              <span
                className="font-display text-2xl font-extrabold tracking-tight"
                style={{ fontStretch: "80%" }}
              >
                SPOOL
              </span>
            </div>
            <p className="mt-3 text-paper/70 max-w-xs">
              The dubbing studio for the internet.
              Made for creators who treat publishing as a craft.
            </p>
          </div>
          <FooterCol title="Studio" items={["How it works", "Languages", "Pricing", "FAQ"]} />
          <FooterCol title="Library" items={["Changelog", "Status", "API", "Brand kit"]} />
          <FooterCol title="Office" items={["Hello@spool", "Press", "Careers", "Privacy"]} />
        </div>
        <div className="mt-12 pt-5 border-t border-paper/20 flex flex-wrap items-center justify-between gap-3 label text-paper/60">
          <span>© {new Date().getFullYear()} Spool Studios — Reel No. 001</span>
          <span>Set in Bricolage Grotesque + Schibsted Grotesk</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="label text-paper/60">{title}</div>
      <ul className="mt-3 space-y-1.5 text-sm">
        {items.map((it) => (
          <li key={it} className="text-paper/90 hover:text-paper">{it}</li>
        ))}
      </ul>
    </div>
  );
}
