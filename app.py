"""
Parth Sethi — Portfolio
A Flask-powered interactive Data Analytics, Data Science & Data Engineering portfolio.
"""

from datetime import datetime
from flask import Flask, jsonify, render_template, request, send_from_directory
from sentiment_engine import analyze_sentiment

app = Flask(__name__)


# ──────────────────────────────────────────────
# Portfolio Data
# ──────────────────────────────────────────────

PROFILE = {
    "name": "Parth Sethi",
    "headline": "Data Analytics · Data Science · Data Engineering",
    "role_badges": ["Data Analyst", "Data Scientist", "Data Engineer"],
    "taglines": [
        "Turning messy datasets into reliable pipelines.",
        "Bridging SQL validation, BI dashboards & applied AI.",
        "Building production-minded data & LLM systems.",
    ],
    "email": "parthsethi161@gmail.com",
    "phone": "+91-6284664989",
    "location": "India · Open to Relocation",
    "github": "https://github.com/parthop161",
    "linkedin": "https://linkedin.com/in/parth-sethi",
    "summary": (
        "B.Tech Computer Science graduate (8.91 CGPA) with hands-on industry experience at "
        "Mu Sigma in enterprise data governance, Python data profiling, and SQL quality validation. "
        "I build end-to-end data pipelines, stakeholder BI dashboards, and resource-efficient AI systems."
    ),
    "impact_metrics": [
        {"value": "+25%", "label": "Dataset Discoverability", "context": "Mu Sigma Dashboards"},
        {"value": "4×", "label": "LLM Size Reduction", "context": "Mistral-7B on T4 GPU"},
        {"value": "8 Feeds", "label": "Automated ETL Pipeline", "context": "BriefCast Hourly Sync"},
        {"value": "15+", "label": "SQL Validation Suites", "context": "Referential Integrity"},
    ],
}

PILLARS = [
    {
        "id": "data-engineering",
        "icon": "⚙️",
        "title": "Data Engineering & Governance",
        "subtitle": "Reliable Ingestion, Profiling & Metadata",
        "description": (
            "Designing automated ETL pipelines with deduplication, SQL referential integrity "
            "test suites, Python anomaly profiling, and OpenMetadata catalog workflows."
        ),
        "tools": ["SQL Server", "PostgreSQL", "Python", "FastAPI", "OpenMetadata", "dbt"],
        "proof": "Mu Sigma · BriefCast",
    },
    {
        "id": "data-analytics",
        "icon": "📊",
        "title": "Data Analytics & BI Storytelling",
        "subtitle": "Metrics, Dashboards & Hypothesis Testing",
        "description": (
            "Translating complex enterprise schemas into clear Power BI and React dashboards, "
            "formulating testable business hypotheses, and reducing redundant data processing."
        ),
        "tools": ["Power BI", "Pandas", "Plotly", "React.js", "A/B Testing", "Excel"],
        "proof": "Mu Sigma (+25% Discoverability)",
    },
    {
        "id": "applied-ai",
        "icon": "🤖",
        "title": "Applied ML & GenAI Systems",
        "subtitle": "NLP Pipelines & Quantized LLMs",
        "description": (
            "Building real-time Scikit-learn NLP classifiers, LLM summarization services with Groq, "
            "and 4-bit quantized Mistral-7B workflows benchmarked on free T4 GPUs."
        ),
        "tools": ["Scikit-learn", "BitsAndBytes", "HuggingFace", "Groq Llama 3.1", "PyTorch", "Docker"],
        "proof": "Secure LLM · BriefCast · Sentiment",
    },
]

EDUCATION = [
    {
        "institution": "Chitkara University, Patiala",
        "degree": "B.Tech — Computer Science & Engineering",
        "period": "2021 – 2025",
        "cgpa": "8.91",
    }
]

EXPERIENCE = [
    {
        "company": "Mu Sigma",
        "team": "Org Platform Team",
        "role": "Trainee Decision Scientist",
        "location": "Bangalore",
        "period": "Oct 2025 – Mar 2026",
        "kpis": [
            {"value": "15+", "label": "Hypotheses Formulated"},
            {"value": "15+", "label": "SQL Validation Cases"},
            {"value": "25%", "label": "Discoverability Boost"},
            {"value": "OpenMetadata", "label": "Governance Rollout"},
        ],
        "pipeline": [
            {"stage": "Audit", "detail": "Gap analysis across visibility & access control"},
            {"stage": "Profile", "detail": "Python checks for nulls, cardinality & outliers"},
            {"stage": "Validate", "detail": "15+ SQL join & referential integrity tests"},
            {"stage": "Govern", "detail": "Evaluated & implemented OpenMetadata catalog"},
            {"stage": "Visualize", "detail": "Power BI / React dashboards for stakeholders"},
        ],
        "case_study": {
            "problem": (
                "Enterprise datasets lacked unified metadata visibility, consistent access standards, "
                "and automated pre-analytics quality gates—causing redundant downstream processing."
            ),
            "solution": (
                "Formulated 15+ governance hypotheses, recommended OpenMetadata, built Python data "
                "profiling scripts (distributions, null patterns, cardinality, outliers), and authored "
                "15+ SQL validation test cases for joins and denormalization."
            ),
            "impact": (
                "Delivered stakeholder-ready Power BI and React dashboards, driving a 25% improvement "
                "in dataset discoverability and measurable reduction in redundant processing."
            ),
        },
    }
]

PROJECTS = [
    {
        "slug": "briefcast",
        "title": "BriefCast",
        "subtitle": "Automated AI News Ingestion & Summarization Pipeline",
        "role_tag": "Data Engineering · GenAI",
        "role_filter": "de ai",
        "metric_badge": "8 RSS Feeds · Hourly ETL · MP3 Audio",
        "description": (
            "End-to-end automated ETL + GenAI digest system pulling 8 Livemint RSS categories every hour, "
            "deduplicating by GUID into SQL Server, summarizing with Llama 3.1, and emailing MP3 briefs."
        ),
        "long_description": (
            "BriefCast combines scheduled data engineering with applied LLMs. Every 60 minutes, "
            "APScheduler triggers an ingestion pipeline across 8 Livemint RSS feeds, parses metadata, "
            "deduplicates records via unique GUID constraints in Microsoft SQL Server (SQLAlchemy ORM), "
            "and generates 2–3 sentence summaries using Groq's Llama 3.1 8B model. At each subscriber's "
            "chosen delivery time, it synthesizes an MP3 audio brief via gTTS and sends a personalized "
            "digest over Gmail SMTP, backed by a FastAPI API and React preference dashboard with JWT & Google OAuth2."
        ),
        "tech": ["Python 3.11", "FastAPI", "SQL Server", "SQLAlchemy", "APScheduler", "Groq Llama 3.1", "gTTS", "React"],
        "features": [
            "Automated hourly ingestion across 8 Livemint RSS categories",
            "GUID-based deduplication in Microsoft SQL Server via SQLAlchemy ORM",
            "2–3 sentence AI summaries generated with Groq API (Llama 3.1 8B)",
            "Automated MP3 audio note synthesis via gTTS (cleaned up post-send)",
            "Personalized Gmail SMTP delivery scheduled per user timezone & time",
            "FastAPI REST backend with JWT + Google OAuth2 and React UI",
        ],
        "architecture": [
            {"step": "Ingest", "detail": "APScheduler pulls 8 Livemint RSS feeds hourly"},
            {"step": "Parse & Dedup", "detail": "Extracts fields & deduplicates by GUID in SQL Server"},
            {"step": "Summarize", "detail": "Groq Llama 3.1 8B generates concise briefs"},
            {"step": "Synthesize", "detail": "gTTS compiles spoken MP3 audio digest"},
            {"step": "Serve & Mail", "detail": "FastAPI + React dashboard & scheduled SMTP mail"},
        ],
        "github": "https://github.com/parthop161/briefcast",
        "demo_url": None,
        "demo_label": "Demo Link Coming Soon",
        "category": "fullstack",
        "icon": "📡",
    },
    {
        "slug": "secure-llm",
        "title": "Secure LLM — 4-Bit Quantization",
        "subtitle": "Running 7B Parameter LLMs on Free T4 GPUs",
        "role_tag": "ML Systems · Optimization",
        "role_filter": "ds ai",
        "metric_badge": "4× Size Cut · 2× Less VRAM · 98% Accuracy",
        "description": (
            "Compressed Mistral-7B-Instruct-v0.2 from ~28 GB (FP32) down to ~7 GB using BitsAndBytes "
            "4-bit NF4 + double quantization, retaining ~98% accuracy on WikiText-2 perplexity benchmarks."
        ),
        "long_description": (
            "Designed to democratize private, self-hosted LLMs without expensive A100 hardware. "
            "Loaded Mistral-7B-Instruct-v0.2 on a free 15 GB NVIDIA T4 GPU (Google Colab / Kaggle), "
            "profiled FP16 memory usage, and applied 4-bit NormalFloat (NF4) + double quantization via "
            "BitsAndBytes with FP16 mixed-precision compute. Evaluated generation throughput and "
            "WikiText-2 perplexity against the full-precision baseline, proving 98% accuracy retention."
        ),
        "tech": ["Python", "BitsAndBytes", "HuggingFace", "PyTorch", "Mistral-7B", "Google Colab T4"],
        "features": [
            "4× model footprint reduction vs. FP32 (~28 GB → ~7 GB)",
            "2× GPU memory reduction vs. FP16 (~14 GB → ~5–7 GB VRAM)",
            "~98% accuracy retained on WikiText-2 perplexity benchmark",
            "NF4 encoding + double quantization (~0.37 bits/param extra savings)",
            "Code-only reproducible notebook + detailed study documentation",
        ],
        "architecture": [
            {"step": "Baseline", "detail": "Profile Mistral-7B FP16 size & VRAM (~14.5 GB)"},
            {"step": "Configure", "detail": "BitsAndBytes 4-bit NF4 + double quantization"},
            {"step": "Compress", "detail": "Load quantized weights comfortably on 15 GB T4"},
            {"step": "Infer", "detail": "Test chat prompts & tokens/sec throughput"},
            {"step": "Benchmark", "detail": "Compare WikiText-2 perplexity (~98% retained)"},
        ],
        "github": "https://github.com/parthop161/secure-llm",
        "demo_url": "https://colab.research.google.com/github/parthop161/secure-llm/blob/main/Secure_LLM_Quantization.ipynb",
        "demo_label": "Open in Colab",
        "category": "ml",
        "icon": "🔐",
    },
    {
        "slug": "sentiment-analyzer",
        "title": "Sentiment Analyzer",
        "subtitle": "End-to-End NLP Classification Pipeline",
        "role_tag": "Data Science · NLP",
        "role_filter": "ds da",
        "metric_badge": "TF-IDF · Random Forest · Live Demo",
        "description": (
            "NLP classification pipeline combining tokenization, stopword removal, TF-IDF vectorization, "
            "and Random Forest tuned with GridSearchCV for real-time Positive/Neutral/Negative predictions."
        ),
        "long_description": (
            "Built a structured text classification pipeline in Python using NLTK and Scikit-learn. "
            "Preprocesses raw text via lowercasing, tokenization, stopword removal, and normalization, "
            "converts documents into weighted n-gram features via TF-IDF vectorization, and trains a "
            "Random Forest classifier tuned through GridSearchCV. Evaluated across accuracy, precision, "
            "recall, F1-score, and confusion matrices, then serialized for real-time API inference."
        ),
        "tech": ["Python", "Scikit-learn", "NLTK", "TF-IDF", "Random Forest", "GridSearchCV"],
        "features": [
            "Text normalization, tokenization, and stopword filtering",
            "TF-IDF feature extraction capturing domain word importance",
            "Random Forest classifier tuned via cross-validated GridSearchCV",
            "Full classification report & confusion matrix evaluation",
            "Interactive live NLP analyzer embedded directly in this portfolio",
        ],
        "architecture": [
            {"step": "Preprocess", "detail": "Lowercase, tokenize, remove stopwords"},
            {"step": "Vectorize", "detail": "TF-IDF feature matrix transformation"},
            {"step": "Tune", "detail": "Random Forest + GridSearchCV hyperparameter search"},
            {"step": "Evaluate", "detail": "Accuracy, precision, recall, F1 & confusion matrix"},
            {"step": "Serve", "detail": "Serialized model exposed for real-time scoring"},
        ],
        "github": "https://github.com/parthop161/Sentiment-Analyzer",
        "demo_url": "#sentiment-playground",
        "demo_label": "Try Live Below",
        "category": "ml",
        "icon": "🧠",
    },
]

# Skills mapped directly to where they are proven in work/projects
SKILLS_PROVEN = [
    {"name": "Python", "category": "Core", "used_in": ["Mu Sigma", "BriefCast", "Secure LLM", "Sentiment Analyzer"]},
    {"name": "SQL (PostgreSQL / SQL Server / MySQL)", "category": "Core", "used_in": ["Mu Sigma", "BriefCast"]},
    {"name": "Pandas & NumPy", "category": "Analytics", "used_in": ["Mu Sigma", "Sentiment Analyzer"]},
    {"name": "Power BI & Plotly", "category": "Analytics", "used_in": ["Mu Sigma"]},
    {"name": "OpenMetadata & Data Governance", "category": "Data Eng", "used_in": ["Mu Sigma"]},
    {"name": "dbt (Exposure)", "category": "Data Eng", "used_in": ["Mu Sigma"]},
    {"name": "FastAPI & Flask", "category": "Data Eng", "used_in": ["BriefCast", "Portfolio"]},
    {"name": "SQLAlchemy & APScheduler", "category": "Data Eng", "used_in": ["BriefCast"]},
    {"name": "Scikit-learn & NLP (TF-IDF)", "category": "ML / AI", "used_in": ["Sentiment Analyzer"]},
    {"name": "BitsAndBytes & HuggingFace", "category": "ML / AI", "used_in": ["Secure LLM"]},
    {"name": "Groq API (Llama 3.1)", "category": "ML / AI", "used_in": ["BriefCast"]},
    {"name": "PyTorch & TensorFlow", "category": "ML / AI", "used_in": ["Secure LLM"]},
    {"name": "React.js", "category": "Frontend", "used_in": ["Mu Sigma", "BriefCast"]},
    {"name": "AWS S3, Git & Docker", "category": "Cloud", "used_in": ["BriefCast", "Portfolio"]},
    {"name": "Hypothesis & A/B Testing", "category": "Analytics", "used_in": ["Mu Sigma"]},
]


# ──────────────────────────────────────────────
# Routes
# ──────────────────────────────────────────────

@app.route("/")
def index():
    return render_template(
        "index.html",
        profile=PROFILE,
        pillars=PILLARS,
        education=EDUCATION,
        experience=EXPERIENCE,
        projects=PROJECTS,
        skills_proven=SKILLS_PROVEN,
        year=datetime.now().year,
    )


@app.route("/project/<slug>")
def project_detail(slug):
    project = next((p for p in PROJECTS if p["slug"] == slug), None)
    if not project:
        return "Project not found", 404
    return render_template(
        "project.html",
        project=project,
        profile=PROFILE,
        year=datetime.now().year,
    )


@app.route("/resume")
def download_resume():
    """Serve the PDF resume directly."""
    return send_from_directory(
        app.static_folder,
        "Parth_Sethi_Resume.pdf",
        as_attachment=False,
    )


@app.route("/api/sentiment", methods=["POST"])
def api_sentiment():
    """Live NLP sentiment analyzer endpoint for the portfolio playground."""
    data = request.get_json(silent=True) or {}
    text = str(data.get("text", "")).strip()
    if not text:
        return jsonify({"error": "Please enter a sentence to analyze."}), 400
    if len(text) > 500:
        return jsonify({"error": "Keep input under 500 characters."}), 400
    return jsonify(analyze_sentiment(text))


@app.route("/api/contact", methods=["POST"])
def contact():
    """Handle contact form submissions."""
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    message = str(data.get("message", "")).strip()

    if not all([name, email, message]):
        return jsonify({"error": "All fields are required"}), 400

    print(f"📬 Contact form: {name} <{email}>")
    print(f"   Message: {message}")

    return jsonify({"success": True, "message": "Thanks! I'll get back to you soon."})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
