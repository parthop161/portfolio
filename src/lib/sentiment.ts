// The Sentiment Analyzer, running entirely in the browser.
//
// sentiment-model.json is made by scripts/export_sentiment_model.py from the
// project's own data: the same tweets, cleaning, 80/20 split and TF-IDF settings
// (1,500 terms, 1–3 word phrases) as the notebook, with a Logistic Regression
// on top. Logistic Regression is one weight per term per class, so the whole
// model is ~60 KB instead of the Random Forest's 72 MB.
//
// Steps, mirroring scikit-learn:
//   1. clean      — the notebook's wp(): drop links, HTML, punctuation, words with digits
//   2. tokenize   — lowercase, words of 2+ letters (TfidfVectorizer's default pattern)
//   3. n-grams    — every 1, 2 and 3 word phrase
//   4. TF-IDF     — count × IDF for known phrases, then scale to length 1 (L2)
//   5. score      — per class: Σ weight × feature + intercept
//   6. softmax    — turn the three scores into probabilities that add up to 100%

import model from "./sentiment-model.json";

export type Label = "Positive" | "Neutral" | "Negative";

export type SentimentResult = {
  sentiment: Label;
  confidence: number; // % for the winning class
  probabilities: Record<Label, number>; // %
  words: { text: string; weight: number }[]; // the input split into words and gaps, for highlighting
  signals: { term: string; push: number }[]; // phrases that most moved the decision
};

const CLASS_LABEL: Record<string, Label> = { positive: "Positive", neutral: "Neutral", negative: "Negative" };
const LABELS = model.classes.map((c) => CLASS_LABEL[c]);
const POS = model.classes.indexOf("positive");
const NEG = model.classes.indexOf("negative");
const INDEX = new Map(model.terms.map((t, i) => [t, i]));

// Python's string.punctuation.
const PUNCTUATION = /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/g;
// Python's \w (letters, numbers, underscore), made Unicode-aware like Python 3.
const WORD = "[\\p{L}\\p{N}_]";

/** The notebook's wp() cleaning step. */
export function clean(text: string): string {
  return text
    .replace(/https?:\/\/\S+|www\.\S+/g, "")
    .replace(/<.*?>+/g, "")
    .replace(PUNCTUATION, "")
    .replace(/\n/g, "")
    .replace(new RegExp(`${WORD}*\\p{Nd}${WORD}*`, "gu"), "");
}

/** TfidfVectorizer's tokenizer: lowercase, then runs of 2+ word characters. */
function tokenize(text: string): string[] {
  return (text.toLowerCase().match(new RegExp(`${WORD}+`, "gu")) ?? []).filter((t) => t.length >= 2);
}

/** Sparse TF-IDF vector: term index → value. */
function vectorize(tokens: string[]): Map<number, number> {
  const counts = new Map<number, number>();
  for (let n = 1; n <= 3; n++) {
    for (let i = 0; i + n <= tokens.length; i++) {
      const j = INDEX.get(tokens.slice(i, i + n).join(" "));
      if (j !== undefined) counts.set(j, (counts.get(j) ?? 0) + 1);
    }
  }
  let norm = 0;
  const vec = new Map<number, number>();
  for (const [j, c] of counts) {
    const v = c * model.idf[j];
    vec.set(j, v);
    norm += v * v;
  }
  norm = Math.sqrt(norm);
  if (norm > 0) for (const [j, v] of vec) vec.set(j, v / norm);
  return vec;
}

function scoresOf(vec: Map<number, number>): number[] {
  return model.coef.map((w, k) => {
    let s = model.intercept[k];
    for (const [j, v] of vec) s += w[j] * v;
    return s;
  });
}

function softmax(scores: number[]): number[] {
  const max = Math.max(...scores);
  const exps = scores.map((s) => Math.exp(s - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

/** Probabilities in the model's class order (used to check against scikit-learn). */
export function predictProba(text: string): number[] {
  return softmax(scoresOf(vectorize(tokenize(clean(text)))));
}

const pct = (p: number) => Math.round(p * 1000) / 10;

/** How strongly a single word leans positive (+) or negative (−), from the model's weights. */
function lean(word: string): number {
  const j = INDEX.get(word);
  return j === undefined ? 0 : model.coef[POS][j] - model.coef[NEG][j];
}

export function analyzeSentiment(text: string): SentimentResult {
  const vec = vectorize(tokenize(clean(text)));
  const probs = softmax(scoresOf(vec));
  const best = probs.indexOf(Math.max(...probs));

  // Which phrases pushed hardest toward the winning class, compared with the other two.
  const signals = [...vec]
    .map(([j, v]) => {
      const others = model.coef.filter((_, k) => k !== best).map((w) => w[j]);
      const push = v * (model.coef[best][j] - others.reduce((a, b) => a + b, 0) / others.length);
      return { term: model.terms[j], push: Math.round(push * 100) / 100 };
    })
    .filter((s) => Math.abs(s.push) >= 0.05)
    .sort((a, b) => Math.abs(b.push) - Math.abs(a.push))
    .slice(0, 6);

  // The original text split into words and the gaps between them, each word with its lean.
  const words = (text.match(/[\p{L}\p{N}_']+|[^\p{L}\p{N}_']+/gu) ?? []).map((part) => ({
    text: part,
    weight: /[\p{L}\p{N}]/u.test(part) ? lean(part.toLowerCase().replace(/'/g, "")) : 0,
  }));

  return {
    sentiment: LABELS[best],
    confidence: pct(probs[best]),
    probabilities: Object.fromEntries(LABELS.map((l, k) => [l, pct(probs[k])])) as Record<Label, number>,
    words,
    signals,
  };
}

export const modelInfo = model.metrics;
