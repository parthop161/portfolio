"use client";

import { useEffect, useRef, useState } from "react";
import results from "@/lib/quantization-results.json";

const R = results;
const GPU_CAP = 15; // a T4 is sold as a 15 GB card
const NOTEBOOK_URL = "https://github.com/parthop161/secure-llm/blob/main/Secure_LLM_Quantization.ipynb";

const SCENES = [
  {
    title: "Load the full model",
    caption: "Mistral-7B in normal 16-bit precision almost fills the free T4 GPU.",
    explain:
      "Each of the 7.24 billion weights is stored in 16 bits. The model alone takes nearly all of the GPU's 15 GB, leaving very little room for prompts and answers.",
    dur: 4500,
  },
  {
    title: "Shrink every weight",
    caption: "BitsAndBytes stores each weight in 4 bits instead of 16.",
    explain:
      "4-bit NormalFloat (NF4) keeps 16 possible values per weight, placed where weights are most common. Double quantization also compresses the scaling numbers, which saves a little more.",
    dur: 4500,
  },
  {
    title: "Load the 4-bit model",
    caption: "The same model now uses a fraction of the GPU.",
    explain:
      "The quantized model is loaded on the same GPU. The memory it frees can go to longer prompts, bigger batches or a second model.",
    dur: 4500,
  },
  {
    title: "Check the accuracy",
    caption: "Both models read the same Wikipedia text (WikiText-2).",
    explain:
      "Perplexity measures how surprised a model is by real text: lower is better. Comparing the two scores shows how much quality the smaller model keeps.",
    dur: 4500,
  },
  {
    title: "The result",
    caption: "A 7B model on a free GPU, with almost the same quality.",
    explain:
      "Smaller, lighter and still accurate, on hardware anyone can use for free on Colab or Kaggle, with no paid cloud GPU.",
    dur: 5500,
  },
];

const STARTS = SCENES.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + SCENES[i - 1].dur], []);
const TOTAL = STARTS[STARTS.length - 1] + SCENES[SCENES.length - 1].dur;

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

function sceneAt(t: number) {
  let i = SCENES.length - 1;
  while (i > 0 && t < STARTS[i]) i--;
  // Each scene animates in its first 70%, then holds so the viewer can read it.
  const p = ease(clamp((t - STARTS[i]) / (SCENES[i].dur * 0.7)));
  return { i, p };
}

function gpuUsed(i: number, p: number) {
  if (i === 0) return lerp(0, R.fp16_gpu_gb, p);
  if (i === 1) return R.fp16_gpu_gb;
  if (i === 2) return lerp(R.fp16_gpu_gb, R.nf4_gpu_gb, p);
  return R.nf4_gpu_gb;
}

const gb = (v: number) => `${v.toFixed(1)} GB`;
const mmss = (ms: number) => `0:${String(Math.floor(ms / 1000)).padStart(2, "0")}`;

export default function QuantizationDemo() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const tRef = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedRef = useRef(false);

  // Advance the timeline while playing.
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const next = Math.min(TOTAL, tRef.current + (now - last));
      last = now;
      tRef.current = next;
      setT(next);
      if (next >= TOTAL) setPlaying(false);
      else raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const seek = (v: number) => {
    tRef.current = v;
    setT(v);
  };

  // Start once when scrolled into view; with reduced motion, show the final frame instead.
  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedRef.current) {
      tRef.current = TOTAL;
      setT(TOTAL);
      return;
    }
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const jump = (i: number) => {
    if (reducedRef.current) {
      seek(STARTS[i] + SCENES[i].dur - 1);
      setPlaying(false);
    } else {
      seek(STARTS[i]);
      setPlaying(true);
    }
  };

  const toggle = () => {
    if (playing) return setPlaying(false);
    if (t >= TOTAL) seek(0);
    setPlaying(true);
  };

  const { i, p } = sceneAt(Math.min(t, TOTAL - 1));
  const used = gpuUsed(i, p);
  const free = GPU_CAP - used;
  const sizeX = R.fp32_theoretical_gb / R.nf4_size_gb;
  const memX = R.fp16_gpu_gb / R.nf4_gpu_gb;
  const isSample = R.status !== "measured";

  return (
    <div ref={rootRef} className="grid gap-6 md:grid-cols-2">
      {/* Left: the story, step by step */}
      <div>
        <p className="mono-label">What&apos;s happening</p>
        <ol className="mt-3 space-y-2">
          {SCENES.map((s, n) => (
            <li key={s.title}>
              <button
                onClick={() => jump(n)}
                aria-current={n === i ? "step" : undefined}
                className={`w-full rounded-lg border p-3 text-left transition ${
                  n === i ? "border-accent bg-surface" : "border-transparent hover:border-line"
                }`}
              >
                <span className="flex items-baseline gap-3">
                  <span className={`font-mono text-xs ${n === i ? "text-accent" : "text-muted"}`}>0{n + 1}</span>
                  <span className={`text-sm font-medium ${n === i ? "text-fg" : "text-muted"}`}>{s.title}</span>
                </span>
                {n === i && <span className="mt-1 block pl-7 text-xs leading-relaxed text-muted">{s.explain}</span>}
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-6 rounded-lg border border-line p-4 text-xs leading-relaxed text-muted">
          <p className="mono-label">About these numbers</p>
          {isSample ? (
            <p className="mt-2">
              <span className="font-medium text-neg">Sample numbers.</span> These are expected values. They will be
              replaced with the measured results of the project notebook running on a free T4 GPU.
            </p>
          ) : (
            <p className="mt-2">
              Measured on {new Date(R.run_at ?? "").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}{" "}
              with the project notebook on Kaggle&apos;s free {R.gpu} GPUs: memory read from PyTorch after loading each
              model, perplexity on {R.perplexity_tokens.toLocaleString()} WikiText-2 tokens, speed averaged over three
              prompts.
            </p>
          )}
          <a href={NOTEBOOK_URL} target="_blank" rel="noreferrer" className="mt-2 inline-block text-accent hover:underline">
            Open the notebook ↗
          </a>
        </div>
      </div>

      {/* Right: the animated stage */}
      <div className="order-first flex min-h-[460px] flex-col rounded-lg border border-line bg-surface p-5 md:order-none">
        <p className="sr-only">
          Mistral-7B uses {gb(R.fp16_gpu_gb)} of GPU memory in 16-bit and {gb(R.nf4_gpu_gb)} in 4-bit NF4, keeping{" "}
          {R.accuracy_retained_pct.toFixed(1)}% of its accuracy.
        </p>

        <div aria-hidden="true" className="flex flex-1 flex-col">
          <div className="flex items-baseline justify-between">
            <span className="mono-label">
              Scene 0{i + 1} / 0{SCENES.length}
            </span>
            <span className="font-mono text-[11px] text-muted">{R.model.split("/")[1]}</span>
          </div>
          <p className="mt-2 text-lg font-semibold">{SCENES[i].title}</p>
          <p className="mt-1 text-sm text-muted">{SCENES[i].caption}</p>

          {/* GPU memory bar: present in every scene so the drop is easy to follow */}
          <div className="mt-5">
            <div className="flex justify-between font-mono text-xs text-muted">
              <span>T4 GPU memory</span>
              <span>
                <span className="text-fg">{gb(used)}</span> / {GPU_CAP} GB
              </span>
            </div>
            <div className="relative mt-1.5 h-5 overflow-hidden rounded-md bg-line">
              <div
                className="h-full rounded-md"
                style={{
                  width: `${(used / GPU_CAP) * 100}%`,
                  background: i < 2 ? "var(--neg)" : "var(--accent)",
                  transition: "background-color 0.6s",
                }}
              />
              {i >= 2 && (
                <div
                  className="absolute inset-y-0 border-r-2 border-dashed border-neg"
                  style={{ left: `${(R.fp16_gpu_gb / GPU_CAP) * 100}%` }}
                />
              )}
            </div>
            <div className="mt-1 flex justify-between font-mono text-[11px] text-muted">
              <span>{i >= 2 ? "4-bit NF4" : "16-bit (FP16)"}</span>
              {i >= 2 && <span className="text-neg">┆ was {gb(R.fp16_gpu_gb)}</span>}
            </div>
          </div>

          {/* Scene body */}
          <div className="mt-6 flex flex-1 flex-col justify-center">
            {i === 0 && (
              <div>
                <p className="text-5xl font-semibold tabular-nums">{gb(used)}</p>
                <p className="mt-2 text-sm text-muted">used just to hold the model</p>
                <p className={`mt-4 font-mono text-sm ${p > 0.6 ? "text-neg" : "text-muted"}`}>
                  {gb(free)} left for prompts and answers
                </p>
              </div>
            )}

            {i === 1 && (
              <div>
                <p className="font-mono text-xs text-muted">One weight</p>
                <div className="mt-2 flex gap-1">
                  {Array.from({ length: 16 }, (_, b) => {
                    const gone = b >= 4 && p > (b - 4) / 12;
                    return (
                      <span
                        key={b}
                        className="h-7 flex-1 rounded-sm transition-all duration-300"
                        style={{
                          background: b < 4 ? "var(--accent)" : "var(--neg)",
                          opacity: gone ? 0.08 : 1,
                          transform: gone ? "scaleY(0.4)" : "none",
                        }}
                      />
                    );
                  })}
                </div>
                <p className="mt-3 text-4xl font-semibold tabular-nums">
                  {Math.round(lerp(16, 4, p))} <span className="text-lg text-muted">bits per weight</span>
                </p>
                <p className="mt-4 font-mono text-sm text-muted">
                  model weights: <span className="text-fg">{gb(lerp(R.fp16_size_gb, R.nf4_size_gb, p))}</span>
                </p>
              </div>
            )}

            {i === 2 && (
              <div>
                <p className="text-5xl font-semibold tabular-nums text-accent">{gb(used)}</p>
                <p className="mt-2 text-sm text-muted">for the same 7.24 billion weights</p>
                <p className="mt-4 font-mono text-sm text-pos">
                  {gb(R.fp16_gpu_gb - used)} of GPU memory freed
                </p>
              </div>
            )}

            {i === 3 && (
              <div className="space-y-4">
                {[
                  { label: "16-bit perplexity", value: R.fp16_perplexity, color: "var(--muted)" },
                  { label: "4-bit perplexity", value: R.nf4_perplexity, color: "var(--accent)" },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between font-mono text-xs text-muted">
                      <span>{row.label}</span>
                      <span className="text-fg">{(row.value * p).toFixed(2)}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-line">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${((row.value * p) / (R.nf4_perplexity * 1.15)) * 100}%`, background: row.color }}
                      />
                    </div>
                  </div>
                ))}
                <p className="pt-2 text-4xl font-semibold tabular-nums text-pos">
                  {(R.accuracy_retained_pct * p).toFixed(1)}%{" "}
                  <span className="text-lg font-normal text-muted">of the accuracy kept</span>
                </p>
              </div>
            )}

            {i === 4 && (
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: `${(sizeX * p).toFixed(1)}×`, label: "smaller than FP32" },
                  { value: `${(memX * p).toFixed(1)}×`, label: "less GPU memory than FP16" },
                  { value: `${(R.accuracy_retained_pct * p).toFixed(1)}%`, label: "accuracy retained" },
                  { value: `${(R.nf4_tokens_per_sec * p).toFixed(1)}`, label: "tokens / sec on a free T4" },
                ].map((k, n) => (
                  <div
                    key={k.label}
                    className="rounded-lg border border-line p-3 transition-all duration-500"
                    style={{ opacity: p > n * 0.15 ? 1 : 0, transform: p > n * 0.15 ? "none" : "translateY(6px)" }}
                  >
                    <p className="text-2xl font-semibold tabular-nums">{k.value}</p>
                    <p className="mt-1 text-xs text-muted">{k.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Player controls */}
        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label={playing ? "Pause" : t >= TOTAL ? "Replay" : "Play"}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-sm transition hover:border-accent hover:text-accent"
          >
            {playing ? "❚❚" : t >= TOTAL ? "↺" : "▶"}
          </button>
          <div className="flex flex-1 gap-1">
            {SCENES.map((s, n) => (
              <button
                key={s.title}
                onClick={() => jump(n)}
                aria-label={`Go to scene ${n + 1}: ${s.title}`}
                className="group h-4 py-1.5"
                style={{ flex: s.dur }}
              >
                <span className="block h-1 overflow-hidden rounded-full bg-line group-hover:bg-muted">
                  <span
                    className="block h-full bg-accent"
                    style={{ width: `${clamp((t - STARTS[n]) / s.dur) * 100}%` }}
                  />
                </span>
              </button>
            ))}
          </div>
          <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">
            {mmss(Math.min(t, TOTAL))} / {mmss(TOTAL)}
          </span>
        </div>
      </div>
    </div>
  );
}
