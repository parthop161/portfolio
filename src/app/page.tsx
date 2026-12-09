import Link from "next/link";
import QuantizationDemo from "@/components/QuantizationDemo";
import SentimentPlayground from "@/components/SentimentPlayground";
import { education, experience, metrics, pillars, profile, projects, skills } from "@/lib/data";

function SectionHead({ id, index, title, intro }: { id: string; index: string; title: string; intro?: string }) {
  return (
    <div id={id} className="mb-10 scroll-mt-20">
      <p className="mono-label">{index}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 sm:py-28">
        <p className="mono-label">{profile.location}</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">{profile.name}</h1>
        <p className="mt-3 text-xl text-muted">{profile.headline}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary">
            View résumé ↗
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">LinkedIn</a>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="bg-surface p-5">
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-3xl font-semibold tabular-nums">{m.value}</dd>
              <p className="mt-1 text-sm">{m.label}</p>
              <p className="mt-0.5 font-mono text-[11px] text-muted">{m.context}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* Focus areas */}
      <section className="section">
        <SectionHead id="focus" index="01 / Focus" title="Three ways I work with data" />
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <article key={p.title} className="flex flex-col rounded-lg border border-line bg-surface p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-accent">{p.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tools.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
              <p className="mt-auto pt-5 font-mono text-[11px] text-muted">Proof → {p.proof}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <SectionHead id="experience" index="02 / Experience" title="Where I've shipped" />
        <article className="rounded-lg border border-line bg-surface p-6 sm:p-8">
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

          <ol className="mt-8 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-5">
            {experience.pipeline.map((s, i) => (
              <li key={s.stage} className="bg-bg p-4">
                <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                <p className="mt-1 font-medium">{s.stage}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{s.detail}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {(["problem", "solution", "impact"] as const).map((k) => (
              <div key={k}>
                <p className="mono-label">{k}</p>
                <p className="mt-2 text-sm leading-relaxed">{experience.caseStudy[k]}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-8 border-t border-line pt-6">
            {experience.kpis.map((k) => (
              <div key={k.label}>
                <p className="text-2xl font-semibold tabular-nums">{k.value}</p>
                <p className="text-xs text-muted">{k.label}</p>
              </div>
            ))}
          </div>
        </article>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-line p-6">
          <div>
            <p className="mono-label">Education</p>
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
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((p) => {
            const liveDemo = p.demo?.url.startsWith("/#") ? p.demo.url : undefined;
            return (
              // The title link is stretched over the whole card; the demo tag sits above it as its own link.
              <div
                key={p.slug}
                className="group relative flex flex-col rounded-lg border border-line bg-surface p-6 transition hover:border-accent"
              >
                <p className="mono-label">{p.tag}</p>
                <h3 className="mt-3 text-lg font-semibold group-hover:text-accent">
                  <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:rounded-lg">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed">{p.hook}</p>
                <p className="mt-auto pt-6 font-mono text-[11px] text-accent">{p.badge}</p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-sm text-muted group-hover:text-fg">Read the story →</span>
                  {liveDemo && (
                    <Link
                      href={liveDemo}
                      className="relative z-10 rounded-full border border-pos/40 px-2.5 py-0.5 font-mono text-[11px] text-pos transition hover:border-pos hover:bg-pos/10"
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

        <h3 className="text-xl font-semibold tracking-tight">Live sentiment analyzer</h3>
        <p className="mt-2 mb-6 max-w-2xl text-muted">
          My Sentiment Analyzer, trained on the same tweets and TF-IDF features, as a lightweight Logistic Regression
          that runs entirely in your browser. Type anything and watch it classify as you go.
        </p>
        <SentimentPlayground />

        <h3 id="quantization" className="mt-16 scroll-mt-20 text-xl font-semibold tracking-tight">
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
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category}>
              <p className="mono-label">{group.category}</p>
              <ul className="mt-3 space-y-3">
                {group.items.map((s) => (
                  <li key={s.name}>
                    <p className="text-sm font-medium">{s.name}</p>
                    <p className="font-mono text-[11px] text-muted">{s.usedIn.join(" · ")}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <SectionHead
          id="contact"
          index="06 / Contact"
          title="Let's talk data"
          intro="Open to Data Analyst, Data Scientist and Data Engineer roles. The fastest way to reach me is email."
        />
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn">GitHub ↗</a>
        </div>
      </section>
    </>
  );
}
