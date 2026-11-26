"""Lightweight NLP sentiment scoring engine for the live portfolio demo."""

import math
import re

STOPWORDS = {
    "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
    "have", "has", "had", "do", "does", "did", "to", "of", "in", "on", "at",
    "for", "with", "by", "from", "as", "into", "that", "this", "it", "its",
    "and", "or", "if", "so", "than", "too", "very", "just", "we", "i", "our",
}

NEGATIONS = {"not", "no", "never", "neither", "hardly", "barely", "cant", "cannot", "didnt", "doesnt", "dont", "isnt", "wasnt"}

INTENSIFIERS = {"extremely", "dramatically", "significantly", "really", "highly", "super", "incredibly", "massively", "much"}

POSITIVE_WEIGHTS = {
    "awesome": 2.0, "amazing": 2.0, "best": 1.8, "better": 1.4, "boost": 1.5,
    "clean": 1.3, "clear": 1.2, "consistent": 1.3, "cut": 0.9, "delivered": 1.2,
    "efficient": 1.5, "excellent": 2.0, "fast": 1.4, "faster": 1.5, "good": 1.3,
    "great": 1.8, "growth": 1.4, "helpful": 1.4, "impressive": 1.8, "improve": 1.4,
    "improved": 1.6, "improvement": 1.6, "innovative": 1.5, "intuitive": 1.4,
    "love": 1.8, "loved": 1.8, "polished": 1.5, "reliable": 1.6, "robust": 1.6,
    "saved": 1.5, "scalable": 1.5, "seamless": 1.6, "smooth": 1.5, "solid": 1.4,
    "strong": 1.4, "success": 1.7, "successful": 1.7, "useful": 1.3, "win": 1.6,
}

NEGATIVE_WEIGHTS = {
    "bad": -1.6, "broken": -2.0, "bug": -1.5, "buggy": -1.7, "crash": -2.0,
    "crashed": -2.0, "delayed": -1.4, "drift": -1.2, "duplicate": -1.1,
    "duplicates": -1.1, "error": -1.6, "errors": -1.6, "fail": -1.8, "failed": -1.9,
    "failure": -1.9, "flawed": -1.5, "hard": -0.9, "issue": -1.2, "issues": -1.3,
    "laggy": -1.5, "leak": -1.6, "messy": -1.4, "missing": -1.3, "nulls": -1.1,
    "oom": -1.8, "outdated": -1.3, "poor": -1.7, "problem": -1.3, "problems": -1.4,
    "redundant": -1.1, "slow": -1.5, "slower": -1.5, "stuck": -1.4, "terrible": -2.0,
    "unstable": -1.6, "vague": -1.2, "weak": -1.4, "worst": -2.0, "wrong": -1.6,
}


def analyze_sentiment(text: str) -> dict:
    """Tokenize, remove stopwords, handle negations, and classify sentiment."""
    raw_tokens = re.findall(r"[a-zA-Z0-9']+", text.lower())
    clean_tokens = [tok.replace("'", "") for tok in raw_tokens if tok.replace("'", "") not in STOPWORDS]

    raw_score = 0.0
    signals = []

    for idx, tok in enumerate(raw_tokens):
        norm = tok.replace("'", "")
        weight = POSITIVE_WEIGHTS.get(norm) or NEGATIVE_WEIGHTS.get(norm)
        if weight is None:
            continue

        prev_tokens = [t.replace("'", "") for t in raw_tokens[max(0, idx - 2):idx]]
        if any(p in NEGATIONS for p in prev_tokens):
            weight *= -0.8
        if any(p in INTENSIFIERS for p in prev_tokens):
            weight *= 1.35

        raw_score += weight
        signals.append({"token": norm, "weight": round(weight, 2)})

    normalized = math.tanh(raw_score / 2.2)
    if normalized >= 0.18:
        label = "Positive"
    elif normalized <= -0.18:
        label = "Negative"
    else:
        label = "Neutral"

    if label == "Neutral":
        confidence = int(round((1.0 - abs(normalized) / 0.18) * 20 + 68))
    else:
        confidence = int(round(min(97, 65 + abs(normalized) * 32)))

    return {
        "sentiment": label,
        "confidence": confidence,
        "score": round(normalized, 2),
        "tokens": clean_tokens[:16],
        "signals": signals[:6],
    }
