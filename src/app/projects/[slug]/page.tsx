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

  return (
    <article className="py-16">
      <Link href="/#projects" className="text-sm text-muted hover:text-fg">
        ← All projects
      </Link>
      <p className="mono-label mt-10">{p.tag}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1>
      <p className="mt-3 text-xl text-muted">{p.subtitle}</p>
      <p className="mt-4 font-mono text-sm text-accent">{p.badge}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={p.github} target="_blank" rel="noreferrer" className="btn-primary">View on GitHub ↗</a>
        {p.demo &&
          (p.demo.url.startsWith("/") ? (
            <Link href={p.demo.url} className="btn">{p.demo.label} →</Link>
          ) : (
            <a href={p.demo.url} target="_blank" rel="noreferrer" className="btn">{p.demo.label} ↗</a>
          ))}
      </div>

      <p className="mt-12 max-w-3xl text-lg leading-relaxed">{p.longDescription}</p>

      <h2 className="mono-label mt-14">Architecture</h2>
      <ol className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-5">
        {p.architecture.map((a, i) => (
          <li key={a.step} className="bg-surface p-4">
            <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
            <p className="mt-1 font-medium">{a.step}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{a.detail}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-10 md:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="mono-label">Highlights</h2>
          <ul className="mt-4 space-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm leading-relaxed">
                <span className="text-accent">▸</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mono-label">Stack</h2>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
