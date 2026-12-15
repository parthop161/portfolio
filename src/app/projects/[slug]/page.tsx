import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const liveDemo = p.demo?.url.startsWith("/") ? p.demo : undefined;

  return (
    <article className="py-16">
      <Link href="/#projects" className="text-sm text-muted hover:text-fg">
        ← All projects
      </Link>
      <p className="pill-label mt-10 block w-fit">{p.tag}</p>
      <h1 className="gradient-text mt-4 pb-1 text-4xl font-extrabold tracking-tight sm:text-6xl">{p.title}</h1>
      <p className="mt-3 text-xl font-medium text-[var(--c2)]">{p.subtitle}</p>
      <p className="mt-4 inline-block rounded-full bg-[var(--c3)]/12 px-3 py-1 font-mono text-sm font-semibold text-[var(--c3)]">{p.badge}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={p.github} target="_blank" rel="noreferrer" className="btn-primary">View on GitHub ↗</a>
        {p.demo && !liveDemo && (
          <a href={p.demo.url} target="_blank" rel="noreferrer" className="btn">{p.demo.label} ↗</a>
        )}
      </div>

      <p className="mt-12 max-w-3xl text-lg leading-relaxed">{p.longDescription}</p>

      {liveDemo && (
        <Link
          href={liveDemo.url}
          className="group fun-card mt-8 flex max-w-3xl items-center justify-between gap-4 p-5 [--c:var(--pos)]"
        >
          <span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-pos uppercase">▶ See it live</span>
            <span className="mt-1 block text-sm text-muted group-hover:text-fg">{liveDemo.label}</span>
          </span>
          <span className="text-xl text-muted transition group-hover:translate-x-1 group-hover:text-pos">→</span>
        </Link>
      )}

      <h2 className="pill-label mt-14">Architecture</h2>
      <ol className="rainbow mt-4 grid gap-3 sm:grid-cols-5">
        {p.architecture.map((a, i) => (
          <li key={a.step} className="tint rounded-xl border-t-4 border-[var(--c)] p-4">
            <span
              className="inline-flex size-7 items-center justify-center rounded-full font-mono text-xs font-bold text-bg"
              style={{ background: "var(--c)" }}
            >
              {i + 1}
            </span>
            <p className="mt-2 font-semibold">{a.step}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{a.detail}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-10 md:grid-cols-[2fr_1fr]">
        {p.lessons ? (
          <div>
            <h2 className="pill-label [--c:var(--c2)]">Decisions &amp; lessons</h2>
            <dl className="mt-4 space-y-5">
              {p.lessons.map((l) => (
                <div key={l.title}>
                  <dt className="flex gap-3 text-sm font-medium">
                    <span className="text-[var(--c2)]">▸</span>
                    {l.title}
                  </dt>
                  <dd className="mt-1 pl-6 text-sm leading-relaxed text-muted">{l.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : (
          <div>
            <h2 className="pill-label [--c:var(--c2)]">Highlights</h2>
            <ul className="mt-4 space-y-3">
              {(p.features ?? []).map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed">
                  <span className="text-[var(--c2)]">▸</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h2 className="pill-label [--c:var(--c4)]">Stack</h2>
          <div className="rainbow mt-4 flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
