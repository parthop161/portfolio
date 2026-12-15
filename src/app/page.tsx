import Link from "next/link";
import QuantizationDemo from "@/components/QuantizationDemo";
import SentimentPlayground from "@/components/SentimentPlayground";
import { education, experience, metrics, pillars, profile, projects, skills } from "@/lib/data";

function SectionHead({ id, index, title, intro }: { id: string; index: string; title: string; intro?: string }) {
  return (
    <div id={id} className="mb-10 scroll-mt-20">
      <p className="pill-label">{index}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 sm:py-28">
        <p className="pill-label">📍 {profile.location}</p>
        <p className="mt-6 text-2xl font-medium">
          <span className="wave" aria-hidden>👋</span> Hi, I&apos;m
        </p>
        <h1 className="gradient-text mt-1 pb-2 text-6xl font-extrabold tracking-tight sm:text-7xl">{profile.name}</h1>
        <p className="mt-3 text-xl font-medium text-[var(--c2)]">{profile.headline}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary">
            View résumé ↗
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">LinkedIn</a>
        </div>

        <dl className="rainbow mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="fun-card tint p-5">
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-c font-[family-name:var(--font-display)] text-4xl font-extrabold tabular-nums">{m.value}</dd>
              <p className="mt-1 text-sm">{m.label}</p>
              <p className="mt-0.5 font-mono text-[11px] text-muted">{m.context}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* Focus areas */}
      <section className="section">
        <SectionHead id="focus" index="01 / Focus" title="Three ways I work with data" />
        <div className="rainbow grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <article key={p.title} className="fun-card flex flex-col">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="text-c mt-1 text-sm font-semibold">{p.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{p.description}</p>
              <div className="rainbow mt-5 flex flex-wrap gap-1.5">
                {p.tools.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
              <p className="text-c mt-auto pt-5 font-mono text-[11px]">Proof → {p.proof}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <SectionHead id="experience" index="02 / Experience" title="Where I've shipped" />
        <article className="fun-card p-6 hover:translate-y-0 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-xl font-semibold">
                {experience.company} <span className="font-normal text-muted">· {experience.team}</span>
              </h3>
              <p className="mt-1 text-muted">
                {experience.role}, {experience.location}
              </p>
            </div>
            <span className="font-mono text-sm text-muted">{experience.period}</span>
          </div>

          <ol className="rainbow mt-8 grid gap-3 sm:grid-cols-5">
            {experience.pipeline.map((s, i) => (
              <li key={s.stage} className="tint rounded-xl p-4">
                <span
                  className="inline-flex size-7 items-center justify-center rounded-full font-mono text-xs font-bold text-bg"
                  style={{ background: "var(--c)" }}
                >
                  {i + 1}
                </span>
                <p className="mt-2 font-semibold">{s.stage}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{s.detail}</p>
              </li>
            ))}
          </ol>

          <div className="rainbow mt-8 grid gap-6 md:grid-cols-3">
            {(["problem", "solution", "impact"] as const).map((k) => (
              <div key={k}>
                <p className="pill-label">{k}</p>
                <p className="mt-2 text-sm leading-relaxed">{experience.caseStudy[k]}</p>
              </div>
            ))}
          </div>

          <div className="rainbow mt-8 flex flex-wrap gap-8 border-t border-line pt-6">
            {experience.kpis.map((k) => (
              <div key={k.label}>
                <p className="text-c font-[family-name:var(--font-display)] text-3xl font-extrabold tabular-nums">{k.value}</p>
                <p className="text-xs text-muted">{k.label}</p>
              </div>
            ))}
          </div>
        </article>

        <div className="fun-card mt-5 flex flex-wrap items-baseline justify-between gap-2 [--c:var(--c4)] hover:translate-y-0">
          <div>
            <p className="pill-label">🎓 Education</p>
            <h3 className="mt-2 font-semibold">{education.institution}</h3>
            <p className="text-sm text-muted">{education.degree}</p>
          </div>
          <p className="font-mono text-sm text-muted">
            {education.period} · CGPA {education.cgpa}
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <SectionHead id="projects" index="03 / Projects" title="Selected projects" />
        <div className="rainbow grid gap-5 md:grid-cols-3">
          {projects.map((p) => {
            const liveDemo = p.demo?.url.startsWith("/#") ? p.demo.url : undefined;
            return (
              // The title link is stretched over the whole card; the demo tag sits above it as its own link.
              <div
                key={p.slug}
                className="group fun-card relative flex flex-col"
              >
                <p className="pill-label self-start">{p.tag}</p>
                <h3 className="mt-3 text-xl font-bold group-hover:text-[var(--c)]">
                  <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:rounded-lg">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed">{p.hook}</p>
                <p className="text-c mt-auto pt-6 font-mono text-[11px] font-semibold">{p.badge}</p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-muted transition group-hover:text-[var(--c)]">Read the story →</span>
                  {liveDemo && (
                    <Link
                      href={liveDemo}
                      className="relative z-10 rounded-full bg-pos/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-pos transition hover:bg-pos/25"
                    >
                      ▶ Live demo
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Playground */}
      <section className="section">
        <SectionHead id="playground" index="04 / Playground" title="See my projects at work" />

        <h3 className="text-2xl font-bold tracking-tight">💬 Live sentiment analyzer</h3>
        <p className="mt-2 mb-6 max-w-2xl text-muted">
          My Sentiment Analyzer, trained on the same tweets and TF-IDF features, as a lightweight Logistic Regression
          that runs entirely in your browser. Type anything and watch it classify as you go.
        </p>
        <SentimentPlayground />

        <h3 id="quantization" className="mt-16 scroll-mt-20 text-2xl font-bold tracking-tight">
          ⚡{" "}
          Secure LLM: fitting a 7B model on a free GPU
        </h3>
        <p className="mt-2 mb-6 max-w-2xl text-muted">
          What 4-bit quantization does to Mistral-7B, step by step: how much GPU memory it uses before and after, and how
          much accuracy it keeps. Click any step to jump to it.
        </p>
        <QuantizationDemo />
      </section>

      {/* Skills */}
      <section className="section">
        <SectionHead id="skills" index="05 / Skills" title="Skills, and where I've used them" />
        <div className="rainbow grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category} className="tint rounded-2xl p-5">
              <p className="pill-label bg-surface!">{group.category}</p>
              <ul className="mt-3 space-y-3">
                {group.items.map((s) => (
                  <li key={s.name}>
                    <p className="text-sm font-semibold">
                      <span className="text-c mr-1.5">●</span>
                      {s.name}
                    </p>
                    <p className="pl-4 font-mono text-[11px] text-muted">{s.usedIn.join(" · ")}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <div className="tint rounded-3xl border-2 border-dashed border-[var(--c)] p-8 [--c:var(--c2)] sm:p-12">
        <SectionHead
          id="contact"
          index="06 / Contact"
          title="Let's talk data ✨"
          intro="Open to Data Analyst, Data Scientist and Data Engineer roles. The fastest way to reach me is email."
        />
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn">GitHub ↗</a>
        </div>
        </div>
      </section>
    </>
  );
}
