"""
Parth Sethi — Portfolio
A Flask-powered personal portfolio website.
"""

from flask import Flask, render_template, request, jsonify
import os
from datetime import datetime

app = Flask(__name__)


# ──────────────────────────────────────────────
# Data — all portfolio content lives here
# ──────────────────────────────────────────────

PROFILE = {
    "name": "Parth Sethi",
    "title": "Data Scientist & ML Engineer",
    "taglines": [
        "Data Scientist",
        "ML Engineer",
        "Full-Stack Builder",
        "Problem Solver",
    ],
    "email": "parthsethi161@gmail.com",
    "phone": "+91-6284664989",
    "github": "https://github.com/parthop161",
    "linkedin": "https://linkedin.com/in/parth-sethi",
    "summary": (
        "Computer Science graduate with hands-on experience at Mu Sigma in data governance, "
        "metadata management, and data analysis. Skilled in Python and SQL for data profiling, "
        "validation, and pipeline workflows. Experienced in working with enterprise datasets, "
        "analyzing data quality, and supporting data-driven decision-making."
    ),
}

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
        "highlights": [
            "Analyzed enterprise data governance (current & future state), highlighting gaps in visibility, access control, and standardization; formulated 15-16 hypotheses to guide workstreams",
            "Evaluated and recommended OpenMetadata as a data governance solution; contributed to its implementation aligned with business requirements",
            "Performed data profiling using Python — analyzing distributions, null patterns, cardinality, and outliers to identify data quality issues",
            "Developed 15+ SQL validation test cases to verify referential integrity, perform joins/denormalization, and qualify datasets for downstream analytics",
            "Designed stakeholder-focused dashboards using Power BI/React, contributing to a 25% improvement in dataset discoverability",
        ],
    }
]

PROJECTS = [
    {
        "slug": "briefcast",
        "title": "BriefCast",
        "subtitle": "AI-Powered News Digest Platform",
        "description": (
            "AI-powered news digest that fetches, summarises, and delivers the latest news "
            "to your inbox with an audio note, every day at your chosen time."
        ),
        "long_description": (
            "BriefCast pulls news from Livemint RSS feeds across 8 categories every hour, "
            "generates a 2-3 sentence AI summary for each article using Llama 3.1 (via Groq API), "
            "and emails a personalised digest with an MP3 audio note to every subscriber at their "
            "preferred time. A React frontend lets users sign up, pick their categories and delivery "
            "time, and read their personalised digest with links to full articles."
        ),
        "tech": ["Python 3.11", "FastAPI", "React", "SQL Server", "Groq/Llama 3.1", "gTTS", "JWT", "Google OAuth"],
        "features": [
            "Fetches 8 RSS categories from Livemint every 60 minutes",
            "AI summarization via Groq API (Llama 3.1 8B)",
            "Text-to-speech MP3 audio digest via gTTS",
            "Personalised email delivery at user-chosen time",
            "Google OAuth + JWT authentication",
            "React dashboard with live news cards",
            "Deduplication by GUID — never stores duplicates",
        ],
        "architecture": [
            {"step": "Fetch", "detail": "Pulls 8 RSS feeds from Livemint every 60 min"},
            {"step": "Parse", "detail": "Extracts title, link, summary, guid"},
            {"step": "Summarize", "detail": "Sends to Groq (Llama 3.1) for AI summary"},
            {"step": "Store", "detail": "Saves to SQL Server with dedup by guid"},
            {"step": "Deliver", "detail": "Builds email digest + MP3, sends at user's time"},
        ],
        "github": "https://github.com/parthop161/briefcast",
        "category": "fullstack",
        "icon": "📡",
    },
    {
        "slug": "sentiment-analyzer",
        "title": "Sentiment Analyzer",
        "subtitle": "NLP Pipeline with ML Classification",
        "description": (
            "Built a sentiment analysis pipeline using NLP techniques and machine learning, "
            "deployed for real-time sentiment classification."
        ),
        "long_description": (
            "End-to-end sentiment analysis pipeline using NLP techniques like tokenization, "
            "stopword removal, and text normalization. Developed and optimized a machine learning "
            "model using TF-IDF vectorization and Random Forest with hyperparameter tuning via "
            "GridSearchCV. Evaluated using accuracy, precision, recall, F1-score, and confusion matrices."
        ),
        "tech": ["Python", "Scikit-learn", "NLP", "TF-IDF", "Random Forest", "GridSearchCV"],
        "features": [
            "NLP preprocessing: tokenization, stopword removal, normalization",
            "TF-IDF vectorization for feature extraction",
            "Random Forest classifier with GridSearchCV tuning",
            "Comprehensive evaluation with confusion matrices",
            "Real-time sentiment prediction deployment",
        ],
        "architecture": [
            {"step": "Preprocess", "detail": "Tokenize, remove stopwords, normalize text"},
            {"step": "Vectorize", "detail": "TF-IDF feature extraction"},
            {"step": "Train", "detail": "Random Forest + GridSearchCV hyperparameter tuning"},
            {"step": "Evaluate", "detail": "Accuracy, precision, recall, F1-score"},
            {"step": "Deploy", "detail": "Real-time prediction endpoint"},
        ],
        "github": "https://github.com/parthop161/sentiment-analyzer",
        "category": "ml",
        "icon": "🧠",
    },
    {
        "slug": "secure-llm",
        "title": "Secure LLM — Quantization Techniques",
        "subtitle": "Running 7B LLMs on Free GPUs",
        "description": (
            "Implemented Mistral-7B on a free T4 GPU using quantization techniques, "
            "achieving 4x size reduction while maintaining 98% accuracy."
        ),
        "long_description": (
            "Focused on democratizing access to larger LLMs by implementing Mistral-7B on "
            "free T4 GPUs using Google Colab and Kaggle. Implemented quantization via the "
            "BitsAndBytes library, achieving a 4x reduction in model size and 2x reduction "
            "in memory usage compared to full-precision float32, while maintaining 98% accuracy "
            "on perplexity benchmarks."
        ),
        "tech": ["Python", "BitsAndBytes", "HuggingFace", "Google Colab", "Mistral-7B"],
        "features": [
            "4x model size reduction (28GB → 7GB)",
            "2x memory usage reduction",
            "98% accuracy maintained vs full-precision",
            "Runs on free T4 GPU (Google Colab / Kaggle)",
            "BitsAndBytes 4-bit quantization",
        ],
        "architecture": [
            {"step": "Load", "detail": "Load Mistral-7B-Instruct-v0.2 from HuggingFace"},
            {"step": "Quantize", "detail": "Apply 4-bit quantization via BitsAndBytes"},
            {"step": "Train", "detail": "Fine-tune on T4 GPU within memory limits"},
            {"step": "Benchmark", "detail": "Perplexity comparison vs full-precision"},
            {"step": "Result", "detail": "98% accuracy at 25% original size"},
        ],
        "github": "https://github.com/parthop161/secure-llm",
        "category": "ml",
        "icon": "🔐",
    },
]

SKILLS = {
    "Languages": ["Python", "SQL", "JavaScript", "HTML/CSS"],
    "ML & AI": ["Scikit-learn", "TensorFlow", "PyTorch", "XGBoost", "NLP"],
    "Data & Viz": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Power BI", "Excel"],
    "Frontend": ["React.js", "Flask", "Tailwind CSS"],
    "Databases": ["MySQL", "PostgreSQL", "MongoDB", "SQL Server"],
    "Cloud & DevOps": ["AWS S3", "Docker", "Git", "GitHub"],
    "Statistics": ["Hypothesis Testing", "A/B Testing", "Regression Analysis", "Probability"],
}


# ──────────────────────────────────────────────
# Routes
# ──────────────────────────────────────────────

@app.route("/")
def index():
    return render_template(
        "index.html",
        profile=PROFILE,
        education=EDUCATION,
        experience=EXPERIENCE,
        projects=PROJECTS,
        skills=SKILLS,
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


@app.route("/api/contact", methods=["POST"])
def contact():
    """Handle contact form submissions."""
    data = request.get_json()
    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    if not all([name, email, message]):
        return jsonify({"error": "All fields are required"}), 400

    # In production, you'd send an email here.
    # For now, just log and acknowledge.
    print(f"📬 Contact form: {name} <{email}>")
    print(f"   Message: {message}")

    return jsonify({"success": True, "message": "Thanks! I'll get back to you soon."})


# ──────────────────────────────────────────────
# Run
# ──────────────────────────────────────────────

if __name__ == "__main__":
    app.run(debug=True, port=5000)
