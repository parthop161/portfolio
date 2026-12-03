"""
Builds the browser version of the Sentiment Analyzer for the portfolio playground.

It repeats the notebook's steps exactly (same tweets, same cleaning, same 80/20
split, same TF-IDF settings), trains a Logistic Regression on those features,
and writes everything the browser needs to src/lib/sentiment-model.json:
the vocabulary, IDF weights and one weight per term per class (~100 KB).

Usage (from the portfolio folder):
    python scripts/export_sentiment_model.py /path/to/Sentiment-Analyzer
"""
import json
import pickle
import re
import string
import sys
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, precision_score, recall_score
from sklearn.model_selection import GridSearchCV, train_test_split

project = Path(sys.argv[1])
out_dir = Path(__file__).resolve().parent.parent / "src" / "lib"


def wp(text):
    """The notebook's cleaning step, unchanged."""
    text = re.sub(r"https?://\S+|www\.\S+", "", text)
    text = re.sub(r"<.*?>+", "", text)
    text = re.sub("[%s]" % re.escape(string.punctuation), "", text)
    text = re.sub(r"\n", "", text)
    text = re.sub(r"\w*\d\w*", "", text)
    return text


# Same data preparation as the notebook.
df = pd.concat([pd.read_csv(project / "content/train.csv", encoding="latin1"),
                pd.read_csv(project / "content/test.csv", encoding="latin1")])
df = df.dropna()
df["selected_text"] = df["selected_text"].apply(wp)
X_train, X_test, y_train, y_test = train_test_split(
    df["selected_text"], df["sentiment"], test_size=0.2, random_state=42)

vectorizer = TfidfVectorizer(max_features=1500, ngram_range=(1, 3))
Xtr = vectorizer.fit_transform(X_train)
Xte = vectorizer.transform(X_test)

# Sanity check: this must be the very same vocabulary the notebook saved.
saved_vec = pickle.load(open(project / "vectorizer.pkl", "rb"))
assert saved_vec.vocabulary_ == vectorizer.vocabulary_, "vocabulary differs from vectorizer.pkl"
print(f"rows: {len(df)}  train: {len(X_train)}  test: {len(X_test)}  (vocabulary matches vectorizer.pkl)")


def scores(y_pred):
    return {"accuracy": accuracy_score(y_test, y_pred),
            "precision": precision_score(y_test, y_pred, average="weighted"),
            "recall": recall_score(y_test, y_pred, average="weighted"),
            "f1": f1_score(y_test, y_pred, average="weighted")}


rf = pickle.load(open(project / "model.pkl", "rb"))
rf_scores = scores(rf.predict(Xte))

search = GridSearchCV(LogisticRegression(max_iter=3000), {"C": [0.5, 1, 2, 4, 8, 16]}, cv=3, n_jobs=-1)
search.fit(Xtr, y_train)
lr = search.best_estimator_
lr_scores = scores(lr.predict(Xte))

print(f"Random Forest (model.pkl):  " + "  ".join(f"{k} {v:.3f}" for k, v in rf_scores.items()))
print(f"Logistic Regression C={search.best_params_['C']}: " + "  ".join(f"{k} {v:.3f}" for k, v in lr_scores.items()))

terms = [t for t, _ in sorted(vectorizer.vocabulary_.items(), key=lambda kv: kv[1])]
model = {
    "about": "Logistic Regression on the Sentiment Analyzer's TF-IDF features (1,500 terms, 1-3 grams), "
             "trained on the same tweets and split as the notebook's Random Forest.",
    "classes": [str(c) for c in lr.classes_],
    "terms": terms,
    "idf": [round(float(v), 5) for v in vectorizer.idf_],
    "coef": [[round(float(v), 4) for v in row] for row in lr.coef_],
    "intercept": [round(float(v), 4) for v in lr.intercept_],
    "metrics": {"logistic_regression": {k: round(v, 3) for k, v in lr_scores.items()},
                "random_forest": {k: round(v, 3) for k, v in rf_scores.items()},
                "test_rows": len(X_test), "train_rows": len(X_train), "C": search.best_params_["C"]},
}
(out_dir / "sentiment-model.json").write_text(json.dumps(model, separators=(",", ":"), ensure_ascii=False))
print(f"wrote {out_dir / 'sentiment-model.json'} ({(out_dir / 'sentiment-model.json').stat().st_size // 1024} KB)")

# Reference answers for checking the browser code gives the same probabilities.
sample = list(X_test.iloc[:400]) + ["I love this so much!", "this is the worst day ever", "meeting at 10am tomorrow",
                                     "not bad at all", "Café déjà vu, naïve résumé", "http://x.com wow!!! 2day <b>great</b>"]
raw_cases = [{"text": t, "probs": [round(float(p), 6) for p in lr.predict_proba(vectorizer.transform([wp(t)]))[0]]}
             for t in sample]
Path(sys.argv[2] if len(sys.argv) > 2 else "/dev/null").write_text(json.dumps(raw_cases))
