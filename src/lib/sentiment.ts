// Lightweight lexicon-based sentiment scorer for the live demo.
// Ported from the original Flask version's sentiment_engine.py; runs entirely in the browser.

const STOPWORDS = new Set(
  "a an the is are was were be been being have has had do does did to of in on at for with by from as into that this it its and or if so than too very just we i our".split(" "),
);
const NEGATIONS = new Set(
  "not no never neither hardly barely cant cannot didnt doesnt dont isnt wasnt".split(" "),
);
const INTENSIFIERS = new Set(
  "extremely dramatically significantly really highly super incredibly massively much".split(" "),
);

const WEIGHTS: Record<string, number> = {
  awesome: 2.0, amazing: 2.0, best: 1.8, better: 1.4, boost: 1.5, clean: 1.3, clear: 1.2,
  consistent: 1.3, cut: 0.9, delivered: 1.2, efficient: 1.5, excellent: 2.0, fast: 1.4,
  faster: 1.5, good: 1.3, great: 1.8, growth: 1.4, helpful: 1.4, impressive: 1.8, improve: 1.4,
  improved: 1.6, improvement: 1.6, innovative: 1.5, intuitive: 1.4, love: 1.8, loved: 1.8,
  polished: 1.5, reliable: 1.6, robust: 1.6, saved: 1.5, scalable: 1.5, seamless: 1.6,
  smooth: 1.5, solid: 1.4, strong: 1.4, success: 1.7, successful: 1.7, useful: 1.3, win: 1.6,
  bad: -1.6, broken: -2.0, bug: -1.5, buggy: -1.7, crash: -2.0, crashed: -2.0, delayed: -1.4,
  drift: -1.2, duplicate: -1.1, duplicates: -1.1, error: -1.6, errors: -1.6, fail: -1.8,
  failed: -1.9, failure: -1.9, flawed: -1.5, hard: -0.9, issue: -1.2, issues: -1.3,
  laggy: -1.5, leak: -1.6, messy: -1.4, missing: -1.3, nulls: -1.1, oom: -1.8, outdated: -1.3,
  poor: -1.7, problem: -1.3, problems: -1.4, redundant: -1.1, slow: -1.5, slower: -1.5,
  stuck: -1.4, terrible: -2.0, unstable: -1.6, vague: -1.2, weak: -1.4, worst: -2.0, wrong: -1.6,
};

export type SentimentResult = {
  sentiment: "Positive" | "Neutral" | "Negative";
  confidence: number;
  score: number;
  tokens: string[];
  signals: { token: string; weight: number }[];
};

const round2 = (n: number) => Math.round(n * 100) / 100;

export function analyzeSentiment(text: string): SentimentResult {
  const raw = (text.toLowerCase().match(/[a-z0-9']+/g) ?? []).map((t) => t.replace(/'/g, ""));
  const tokens = raw.filter((t) => !STOPWORDS.has(t));

  let rawScore = 0;
  const signals: SentimentResult["signals"] = [];
  raw.forEach((tok, i) => {
    let w = WEIGHTS[tok];
    if (w === undefined) return;
    const prev = raw.slice(Math.max(0, i - 2), i);
    if (prev.some((p) => NEGATIONS.has(p))) w *= -0.8;
    if (prev.some((p) => INTENSIFIERS.has(p))) w *= 1.35;
    rawScore += w;
    signals.push({ token: tok, weight: round2(w) });
  });

  const score = Math.tanh(rawScore / 2.2);
  const sentiment = score >= 0.18 ? "Positive" : score <= -0.18 ? "Negative" : "Neutral";
  const confidence =
    sentiment === "Neutral"
      ? Math.round((1 - Math.abs(score) / 0.18) * 20 + 68)
      : Math.round(Math.min(97, 65 + Math.abs(score) * 32));

  return { sentiment, confidence, score: round2(score), tokens: tokens.slice(0, 16), signals: signals.slice(0, 6) };
}
