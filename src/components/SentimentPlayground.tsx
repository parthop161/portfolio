"use client";

import { useMemo, useState } from "react";
import { analyzeSentiment } from "@/lib/sentiment";

const EXAMPLES = [
  "The new pipeline is incredibly fast and reliable.",
  "The dashboard was slow and full of errors.",
  "The report was not bad, just a bit outdated.",
];

const TONE = {
  Positive: "text-pos",
  Neutral: "text-muted",
  Negative: "text-neg",
} as const;

export default function SentimentPlayground() {
  const [text, setText] = useState(EXAMPLES[0]);
  const result = useMemo(() => (text.trim() ? analyzeSentiment(text) : null), [text]);
  const pct = result ? ((result.score + 1) / 2) * 100 : 50;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <label htmlFor="sentiment-input" className="mono-label">
          Input text
        </label>
        <textarea
          id="sentiment-input"
          value={text}
          maxLength={500}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          className="mt-2 w-full resize-none rounded-lg border border-line bg-surface p-4 text-[15px] leading-relaxed outline-none focus:border-accent"
          placeholder="Type a sentence…"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => setText(ex)}
              className="rounded-full border border-line px-3 py-1 text-xs text-muted transition hover:border-accent hover:text-fg"
            >
              {ex.length > 34 ? ex.slice(0, 34) + "…" : ex}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-line bg-surface p-5" aria-live="polite">
        {result ? (
          <>
            <div className="flex items-baseline justify-between">
              <span className={`text-3xl font-semibold ${TONE[result.sentiment]}`}>{result.sentiment}</span>
              <span className="font-mono text-sm text-muted">{result.confidence}% conf.</span>
            </div>

            <div className="mt-5">
              <div className="relative h-2 rounded-full bg-gradient-to-r from-neg via-line to-pos">
                <div
                  className="absolute top-1/2 h-4 w-1 -translate-x-1/2 -translate-y-1/2 rounded bg-fg transition-all"
                  style={{ left: `${pct}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between font-mono text-[11px] text-muted">
                <span>−1</span>
                <span>score {result.score.toFixed(2)}</span>
                <span>+1</span>
              </div>
            </div>

            <p className="mono-label mt-5">Signals</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.signals.length ? (
                result.signals.map((s, i) => (
                  <span
                    key={i}
                    className={`rounded border border-line px-2 py-0.5 font-mono text-xs ${s.weight > 0 ? "text-pos" : "text-neg"}`}
                  >
                    {s.token} {s.weight > 0 ? "+" : ""}
                    {s.weight}
                  </span>
                ))
              ) : (
                <span className="text-sm text-muted">No sentiment-bearing words found.</span>
              )}
            </div>

            <p className="mono-label mt-5">Tokens after stopword removal</p>
            <p className="mt-2 font-mono text-xs leading-relaxed text-muted">[{result.tokens.join(", ")}]</p>
          </>
        ) : (
          <p className="text-muted">Type something to analyze.</p>
        )}
      </div>
    </div>
  );
}
