export const profile = {
  name: "Parth Sethi",
  headline: "Data Analytics · Data Science · Data Engineering",
  roles: ["Data Analyst", "Data Scientist", "Data Engineer"],
  taglines: [
    "Turning messy datasets into reliable pipelines.",
    "Bridging SQL validation, BI dashboards & applied AI.",
    "Building production-minded data & LLM systems.",
  ],
  email: "parthsethi161@gmail.com",
  location: "India · Open to Relocation",
  github: "https://github.com/parthop161",
  linkedin: "https://www.linkedin.com/in/parth-sethi-a77235265/",
  resume: "/Parth_Sethi_Resume.pdf",
  summary:
    "B.Tech Computer Science graduate (8.91 CGPA) with hands-on industry experience at Mu Sigma in enterprise data governance, Python data profiling, and SQL quality validation. I build end-to-end data pipelines, stakeholder BI dashboards, and resource-efficient AI systems.",
};

export const metrics = [
  { value: "+25%", label: "Dataset discoverability", context: "Mu Sigma dashboards" },
  { value: "7.2×", label: "LLM size reduction", context: "Mistral-7B on a T4 GPU" },
  { value: "8", label: "RSS feeds, hourly ETL", context: "BriefCast" },
  { value: "15+", label: "SQL validation suites", context: "Referential integrity" },
];

export const pillars = [
  {
    title: "Data Engineering & Governance",
    subtitle: "Reliable ingestion, profiling & metadata",
    description:
      "Designing automated ETL pipelines with deduplication, SQL referential-integrity test suites, Python anomaly profiling, and OpenMetadata catalog workflows.",
    tools: ["SQL Server", "PostgreSQL", "Python", "FastAPI", "OpenMetadata", "dbt"],
    proof: "Mu Sigma · BriefCast",
  },
  {
    title: "Data Analytics & BI Storytelling",
    subtitle: "Metrics, dashboards & hypothesis testing",
    description:
      "Translating complex enterprise schemas into clear React dashboards, formulating testable business hypotheses, and reducing redundant data processing.",
    tools: ["Pandas", "Plotly", "Matplotlib", "React.js", "A/B Testing", "Excel"],
    proof: "Mu Sigma (+25% discoverability)",
  },
  {
    title: "Applied ML & GenAI Systems",
    subtitle: "NLP pipelines & quantized LLMs",
    description:
      "Building real-time Scikit-learn NLP classifiers, LLM summarization services with Groq, and 4-bit quantized Mistral-7B workflows benchmarked on free T4 GPUs.",
    tools: ["Scikit-learn", "BitsAndBytes", "HuggingFace", "Groq Llama 3.1", "PyTorch"],
    proof: "Secure LLM · BriefCast · Sentiment",
  },
];

export const education = {
  institution: "Chitkara University, Patiala",
  degree: "B.Tech — Computer Science & Engineering",
  period: "2021 – 2025",
  cgpa: "8.91",
};

export const experience = {
  company: "Mu Sigma",
  team: "Org Platform Team",
  role: "Trainee Decision Scientist",
  location: "Bangalore",
  period: "Oct 2025 – Mar 2026",
  kpis: [
    { value: "15+", label: "Hypotheses formulated" },
    { value: "15+", label: "SQL validation cases" },
    { value: "25%", label: "Discoverability boost" },
  ],
  pipeline: [
    { stage: "Audit", detail: "Gap analysis across visibility & access control" },
    { stage: "Profile", detail: "Python checks for nulls, cardinality & outliers" },
    { stage: "Validate", detail: "15+ SQL join & referential-integrity tests" },
    { stage: "Govern", detail: "Evaluated & implemented OpenMetadata catalog" },
    { stage: "Visualize", detail: "React dashboards for stakeholders" },
  ],
  caseStudy: {
    problem:
      "Enterprise datasets lacked unified metadata visibility, consistent access standards, and automated pre-analytics quality gates — causing redundant downstream processing.",
    solution:
      "Formulated 15+ governance hypotheses, recommended OpenMetadata, built Python data-profiling scripts (distributions, null patterns, cardinality, outliers), and authored 15+ SQL validation test cases for joins and denormalization.",
    impact:
      "Delivered stakeholder-ready React dashboards, driving a 25% improvement in dataset discoverability and a measurable reduction in redundant processing.",
  },
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  /** One-line question shown on the project card. */
  hook: string;
  /** The single headline number shown on the card and project page. */
  badge: string;
  /** Used for the page's search-engine description only. */
  description: string;
  longDescription: string;
  tech: string[];
  /** "Highlights" list on the project page (projects without lessons). */
  features?: string[];
  /** "Decisions & lessons" on the project page: the story behind the numbers. */
  lessons?: { title: string; detail: string }[];
  architecture: { step: string; detail: string }[];
  github: string;
  demo?: { url: string; label: string };
};

export const projects: Project[] = [
  {
    slug: "briefcast",
    title: "BriefCast",
    subtitle: "Automated AI news ingestion & summarization pipeline",
    tag: "Data Engineering · GenAI",
    hook: "What if the news summarized itself and arrived when you wanted it?",
    badge: "8 RSS feeds, summarized every hour",
    description:
      "End-to-end ETL + GenAI digest system pulling 8 Livemint RSS categories every hour, deduplicating by GUID into SQL Server, summarizing with Llama 3.1, and emailing MP3 briefs.",
    longDescription:
      "BriefCast combines scheduled data engineering with applied LLMs. Every 60 minutes, APScheduler triggers an ingestion pipeline across 8 Livemint RSS feeds, parses metadata, deduplicates records via unique GUID constraints in Microsoft SQL Server (SQLAlchemy ORM), and generates 2–3 sentence summaries using Groq's Llama 3.1 8B model. At each subscriber's chosen delivery time, it synthesizes an MP3 audio brief via gTTS and sends a personalized digest over Gmail SMTP, backed by a FastAPI API and a React preference dashboard with JWT & Google OAuth2.",
    tech: ["Python 3.11", "FastAPI", "SQL Server", "SQLAlchemy", "APScheduler", "Groq Llama 3.1", "gTTS", "React"],
    features: [
      "Automated hourly ingestion across 8 Livemint RSS categories",
      "GUID-based deduplication in Microsoft SQL Server via SQLAlchemy ORM",
      "2–3 sentence AI summaries generated with Groq API (Llama 3.1 8B)",
      "Automated MP3 audio note synthesis via gTTS (cleaned up post-send)",
      "Personalized Gmail SMTP delivery scheduled per user time",
      "FastAPI REST backend with JWT + Google OAuth2 and React UI",
    ],
    architecture: [
      { step: "Ingest", detail: "APScheduler pulls 8 Livemint RSS feeds hourly" },
      { step: "Parse & dedup", detail: "Extracts fields & deduplicates by GUID in SQL Server" },
      { step: "Summarize", detail: "Groq Llama 3.1 8B generates concise briefs" },
      { step: "Synthesize", detail: "gTTS compiles a spoken MP3 digest" },
      { step: "Serve & mail", detail: "FastAPI + React dashboard & scheduled SMTP mail" },
    ],
    github: "https://github.com/parthop161/briefcast",
  },
  {
    slug: "secure-llm",
    title: "Secure LLM — 4-bit Quantization",
    subtitle: "Running 7B-parameter LLMs on free T4 GPUs",
    tag: "ML Systems · Optimization",
    hook: "Can a 7-billion-parameter model run on a free GPU?",
    badge: "13.5 GB → 3.9 GB of GPU memory",
    description:
      "Compressed Mistral-7B-Instruct-v0.2 from 27 GB (FP32) to 3.7 GB with BitsAndBytes 4-bit NF4 + double quantization, keeping 97.3% of full-precision quality on WikiText-2 perplexity.",
    longDescription:
      "Designed to make private, self-hosted LLMs possible without expensive A100 hardware. Loaded Mistral-7B-Instruct-v0.2 on a free 15 GB NVIDIA T4 GPU (Google Colab / Kaggle), profiled FP16 memory usage, and applied 4-bit NormalFloat (NF4) + double quantization via BitsAndBytes with FP16 mixed-precision compute. Then measured generation speed and WikiText-2 perplexity against the full-precision baseline to see how much quality the smaller model keeps.",
    tech: ["Python", "BitsAndBytes", "HuggingFace", "PyTorch", "Mistral-7B", "Colab T4"],
    lessons: [
      {
        title: "Why 4-bit NF4, not 8-bit",
        detail:
          "8-bit would only halve the 16-bit model. NF4 cuts it to about a quarter, and its 16 levels sit where weights are most common, so very little quality is lost.",
      },
      {
        title: "Squeezing the scale numbers too",
        detail:
          "Every block of weights carries a small scale number. Double quantization compresses those as well, saving about 0.37 bits per weight for free.",
      },
      {
        title: "Count memory on every GPU",
        detail:
          "Kaggle's T4 x2 splits the 16-bit model across two cards. Reading only the first GPU undercounted it, so the notebook adds up memory on all of them.",
      },
      {
        title: "Install libraries together",
        detail:
          "Installing transformers and datasets in separate steps left an incompatible huggingface-hub behind. One install command lets pip pick versions that work together.",
      },
      {
        title: "Report the miss honestly",
        detail:
          "The quality target was 98% and the run landed just below it. The notebook prints ✗ instead of a hard-coded tick, and notes that a 50-paragraph test can move a little between runs.",
      },
    ],
    architecture: [
      { step: "Baseline", detail: "Load Mistral-7B in 16-bit and profile its size & GPU memory" },
      { step: "Configure", detail: "BitsAndBytes 4-bit NF4 + double quantization" },
      { step: "Compress", detail: "Load the 4-bit weights on the same 15 GB T4" },
      { step: "Infer", detail: "Test chat prompts & tokens/sec throughput" },
      { step: "Benchmark", detail: "Compare WikiText-2 perplexity against the 16-bit model" },
    ],
    github: "https://github.com/parthop161/secure-llm",
    demo: {
      url: "/#quantization",
      label: "Watch Mistral-7B's GPU memory drop, step by step, in the Playground",
    },
  },
  {
    slug: "sentiment-analyzer",
    title: "Sentiment Analyzer",
    subtitle: "End-to-end NLP classification pipeline",
    tag: "Data Science · NLP",
    hook: "Is a tweet positive, neutral or negative?",
    badge: "Trained on 27,480 tweets",
    description:
      "NLP pipeline combining tokenization, stopword removal, TF-IDF vectorization, and a Random Forest tuned with GridSearchCV for Positive / Neutral / Negative predictions.",
    longDescription:
      "A structured text-classification pipeline in Python using NLTK and Scikit-learn, trained on 27,480 tweets. Raw text is lowercased, tokenized, stripped of stopwords and normalized, converted into weighted n-gram features via TF-IDF, and classified by a Random Forest tuned through GridSearchCV. Evaluated across accuracy, precision, recall, F1-score and confusion matrices, then serialized for real-time inference.",
    tech: ["Python", "Scikit-learn", "NLTK", "TF-IDF", "Random Forest", "GridSearchCV"],
    features: [
      "Text normalization, tokenization and stopword filtering",
      "TF-IDF feature extraction capturing domain word importance",
      "Random Forest classifier tuned via cross-validated GridSearchCV",
      "Full classification report & confusion-matrix evaluation",
    ],
    architecture: [
      { step: "Preprocess", detail: "Lowercase, tokenize, remove stopwords" },
      { step: "Vectorize", detail: "TF-IDF feature matrix transformation" },
      { step: "Tune", detail: "Random Forest + GridSearchCV search" },
      { step: "Evaluate", detail: "Accuracy, precision, recall, F1 & confusion matrix" },
      { step: "Serve", detail: "Serialized model exposed for real-time scoring" },
    ],
    github: "https://github.com/parthop161/Sentiment-Analyzer",
    demo: { url: "/#playground", label: "Type any sentence and watch it classify live in the Playground" },
  },
];

export const skills: { category: string; items: { name: string; usedIn: string[] }[] }[] = [
  {
    category: "Core",
    items: [
      { name: "Python", usedIn: ["Mu Sigma", "BriefCast", "Secure LLM", "Sentiment"] },
      { name: "SQL (PostgreSQL / SQL Server / MySQL)", usedIn: ["Mu Sigma", "BriefCast"] },
    ],
  },
  {
    category: "Analytics",
    items: [
      { name: "Pandas & NumPy", usedIn: ["Mu Sigma", "Sentiment"] },
      { name: "Matplotlib, Seaborn & Plotly", usedIn: ["Secure LLM", "Sentiment"] },
      { name: "Hypothesis & A/B testing", usedIn: ["Mu Sigma"] },
    ],
  },
  {
    category: "Data Engineering",
    items: [
      { name: "OpenMetadata & governance", usedIn: ["Mu Sigma"] },
      { name: "FastAPI & Flask", usedIn: ["BriefCast"] },
      { name: "SQLAlchemy & APScheduler", usedIn: ["BriefCast"] },
    ],
  },
  {
    category: "ML / AI",
    items: [
      { name: "Scikit-learn & NLP (TF-IDF)", usedIn: ["Sentiment"] },
      { name: "BitsAndBytes & HuggingFace", usedIn: ["Secure LLM"] },
      { name: "Groq API (Llama 3.1)", usedIn: ["BriefCast"] },
    ],
  },
  {
    category: "Frontend & Tools",
    items: [
      { name: "React.js / Next.js", usedIn: ["Mu Sigma", "BriefCast", "This site"] },
      { name: "Git & GitHub", usedIn: ["Everything"] },
    ],
  },
];
