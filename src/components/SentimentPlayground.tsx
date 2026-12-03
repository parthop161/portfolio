"use client";

import { useMemo, useState } from "react";
import { analyzeSentiment, modelInfo, type Label } from "@/lib/sentiment";

const EXAMPLES = [
  "Thank you so much, this is awesome",
  "Worst customer service ever, so annoying",
  "Watching a movie tonight",
  "My phone broke again, I hate this",
];

const ORDER: Label[] = ["Positive", "Neutral", "Negative"];

const TONE: Record<Label, string> = {
  Positive: "text-pos",
  Neutral: "text-muted",
  Negative: "text-neg",
};

const BAR: Record<Label, string> = {
  Positive: "var(--pos)",
  Neutral: "var(--muted)",
  Negative: "var(--neg)",
};

// Words leaning positive get a green wash, negative a red one; stronger lean, stronger colour.
function highlight(weight: number): React.CSSProperties | undefined {
  if (Math.abs(weight) < 0.4) return undefined;
  const strength = Math.min(45, Math.round(Math.abs(weight) * 9) + 10);
  const color = weight > 0 ? "var(--pos)" : "var(--neg)";
  return { background: `color-mix(in srgb, ${color} ${strength}%, transparent)` };
}

export default function SentimentPlayground() {
  const [text, setText] = useState(EXAMPLES[0]);
  const result = useMemo(() => (text.trim() ? analyzeSentiment(text) : null), [text]);
  const accuracy = (modelInfo.logistic_regression.accuracy * 100).toFixed(1);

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

        <div className="mt-6 rounded-lg border border-line p-4 text-xs leading-relaxed text-muted">
          <p className="mono-label">About this model</p>
          <p className="mt-2">
            Trained on the project&apos;s {(modelInfo.train_rows + modelInfo.test_rows).toLocaleString()} tweets
            with the same cleaning and TF-IDF features (1,500 terms, 1–3 word phrases), with a Logistic
            Regression on top: {accuracy}% accuracy on {modelInfo.test_rows.toLocaleString()} held-out tweets.
            The whole model is about 60 KB and runs in your browser, so nothing you type is sent anywhere.
          </p>
          <p className="mt-2">
            It learned from short tweet phrases, so short, tweet-like sentences work best. Like any
            bag-of-words model it reads words, not meaning: sarcasm and phrases like &ldquo;not bad&rdquo; can
            fool it.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-line bg-surface p-5" aria-live="polite">
        {result ? (
          <>
            <div className="flex items-baseline justify-between">
              <span className={`text-3xl font-semibold ${TONE[result.sentiment]}`}>{result.sentiment}</span>
              <span className="font-mono text-sm text-muted">{result.confidence}% conf.</span>
            </div>

            <div className="mt-5 space-y-3">
              {ORDER.map((label) => (
                <div key={label}>
                  <div className="flex justify-between font-mono text-xs text-muted">
                    <span>{label}</span>
                    <span>{result.probabilities[label].toFixed(1)}%</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${result.probabilities[label]}%`, background: BAR[label] }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mono-label mt-6">How each word leans</p>
            <p className="mt-2 text-[15px] leading-loose">
              {result.words.map((w, i) => (
                <span key={i} className="rounded px-0.5" style={highlight(w.weight)}>
                  {w.text}
                </span>
              ))}
            </p>
            <div className="mt-2 flex gap-4 font-mono text-[11px] text-muted">
              <span><span className="mr-1 inline-block h-2 w-2 rounded-sm bg-pos" />positive</span>
              <span><span className="mr-1 inline-block h-2 w-2 rounded-sm bg-neg" />negative</span>
            </div>

            <p className="mono-label mt-6">What decided it</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.signals.length ? (
                result.signals.map((s) => (
                  <span
                    key={s.term}
                    className={`rounded border border-line px-2 py-0.5 font-mono text-xs ${s.push > 0 ? TONE[result.sentiment] : "text-muted"}`}
                    title={s.push > 0 ? `pushed toward ${result.sentiment}` : `pushed away from ${result.sentiment}`}
                  >
                    {s.term} {s.push > 0 ? "+" : ""}
                    {s.push}
                  </span>
                ))
              ) : (
                <span className="text-sm text-muted">None of these words are in the model&apos;s vocabulary.</span>
              )}
            </div>
          </>
        ) : (
          <p className="text-muted">Type something to analyze.</p>
        )}
      </div>
    </div>
  );
}
