/* ══════════════════════════════════════════════
   Parth Sethi — Interactive Portfolio Scripts
   ══════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {
    // ── Theme Toggle ──
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = themeToggle?.querySelector(".theme-icon");
    const html = document.documentElement;

    const savedTheme = localStorage.getItem("theme") || "dark";
    html.setAttribute("data-theme", savedTheme);
    if (themeIcon) themeIcon.textContent = savedTheme === "dark" ? "🌙" : "☀️";

    themeToggle?.addEventListener("click", () => {
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        if (themeIcon) themeIcon.textContent = next === "dark" ? "🌙" : "☀️";
    });

    // ── Navbar Scroll & Mobile Menu ──
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        navbar?.classList.toggle("scrolled", window.scrollY > 40);
    });

    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    navToggle?.addEventListener("click", () => navLinks?.classList.toggle("active"));
    navLinks?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => navLinks.classList.remove("active"));
    });

    // ── Hero Typing Animation ──
    const taglines = window.TAGLINES || ["Data Analytics · Data Science · Data Engineering"];
    const typingEl = document.getElementById("typing-text");
    let tIdx = 0;
    let cIdx = 0;
    let deleting = false;

    function typeLoop() {
        if (!typingEl) return;
        const phrase = taglines[tIdx];
        if (!deleting) {
            typingEl.textContent = phrase.slice(0, ++cIdx);
            if (cIdx === phrase.length) {
                deleting = true;
                setTimeout(typeLoop, 2200);
                return;
            }
            setTimeout(typeLoop, 45);
        } else {
            typingEl.textContent = phrase.slice(0, --cIdx);
            if (cIdx === 0) {
                deleting = false;
                tIdx = (tIdx + 1) % taglines.length;
                setTimeout(typeLoop, 300);
                return;
            }
            setTimeout(typeLoop, 25);
        }
    }
    typeLoop();

    // ── Project Role Filters ──
    const projectFilters = document.querySelectorAll("#project-filters .filter-btn");
    const showcaseCards = document.querySelectorAll(".showcase-card");
    projectFilters.forEach((btn) => {
        btn.addEventListener("click", () => {
            projectFilters.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const filter = btn.dataset.filter;
            showcaseCards.forEach((card) => {
                const roles = (card.dataset.roles || "").split(" ");
                const show = filter === "all" || roles.includes(filter);
                card.classList.toggle("hidden-item", !show);
            });
        });
    });

    // ── BriefCast Interactive Preview Tabs & Audio Wave ──
    const bcSamples = {
        tech: {
            headline: "Enterprise AI Adoption Accelerates Cloud Inference Demand",
            summary: "Tech firms are expanding hybrid inference clusters to handle real-time LLM workloads while cutting latency. Specialized hardware and 4-bit quantization continue driving lower serving costs.",
            time: "gTTS MP3 · 01:42",
        },
        economy: {
            headline: "Manufacturing PMI Signals Steady Q4 Industrial Expansion",
            summary: "Domestic output and new export orders rose across key corridors this month, keeping core supply-chain utilization above historical baselines while inflation expectations remain anchored.",
            time: "gTTS MP3 · 01:28",
        },
        science: {
            headline: "Open-Weight Language Models Shrink Hardware Footprint for Labs",
            summary: "Researchers demonstrated that 4-bit NormalFloat quantization preserves nearly full-precision benchmark scores, enabling university and enterprise teams to run 7B models on single modest GPUs.",
            time: "gTTS MP3 · 01:55",
        },
    };

    const bcTabs = document.querySelectorAll("#bc-tabs .bc-tab");
    const bcHeadline = document.getElementById("bc-headline");
    const bcSummary = document.getElementById("bc-summary");
    const bcTime = document.getElementById("bc-time");

    bcTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            bcTabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            const item = bcSamples[tab.dataset.cat];
            if (item && bcHeadline && bcSummary && bcTime) {
                bcHeadline.textContent = item.headline;
                bcSummary.textContent = item.summary;
                bcTime.textContent = item.time;
            }
        });
    });

    const bcPlayBtn = document.getElementById("bc-play-btn");
    const bcWave = document.getElementById("bc-wave");
    bcPlayBtn?.addEventListener("click", () => {
        const playing = bcWave?.classList.toggle("playing");
        bcPlayBtn.textContent = playing ? "❚❚" : "▶";
    });

    // ── Secure LLM Interactive Precision Switcher ──
    const quantModes = {
        fp32: {
            sizeText: "~28.0 GB (Baseline)",
            sizePct: "100%",
            vramText: "OOM (>15 GB T4 Limit)",
            vramPct: "100%",
            vramColor: "var(--danger)",
            accText: "100.0% (Reference)",
            accPct: "100%",
            status: "❌ Fails on free 15 GB T4 GPUs — requires expensive high-VRAM hardware.",
        },
        fp16: {
            sizeText: "~14.5 GB (2× smaller)",
            sizePct: "52%",
            vramText: "~14.2 GB / 15 GB",
            vramPct: "95%",
            vramColor: "var(--amber)",
            accText: "100.0% (FP16 Baseline)",
            accPct: "100%",
            status: "⚠️ Barely fits on a 15 GB T4 — leaves almost zero VRAM for inference batches.",
        },
        nf4: {
            sizeText: "~7.0 GB (4× smaller vs FP32)",
            sizePct: "25%",
            vramText: "~6.1 GB / 15 GB",
            vramPct: "41%",
            vramColor: "var(--teal)",
            accText: "98.0%",
            accPct: "98%",
            status: "✅ Fits comfortably on free Google Colab / Kaggle T4 GPU with headroom for inference.",
        },
    };

    const precBtns = document.querySelectorAll("#precision-switcher .prec-btn");
    const qSizeText = document.getElementById("q-size-text");
    const qSizeBar = document.getElementById("q-size-bar");
    const qVramText = document.getElementById("q-vram-text");
    const qVramBar = document.getElementById("q-vram-bar");
    const qAccText = document.getElementById("q-acc-text");
    const qAccBar = document.getElementById("q-acc-bar");
    const qStatus = document.getElementById("quant-status-box");

    precBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            precBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const d = quantModes[btn.dataset.mode];
            if (!d) return;
            if (qSizeText) qSizeText.textContent = d.sizeText;
            if (qSizeBar) qSizeBar.style.width = d.sizePct;
            if (qVramText) qVramText.textContent = d.vramText;
            if (qVramBar) {
                qVramBar.style.width = d.vramPct;
                qVramBar.style.background = d.vramColor;
            }
            if (qAccText) qAccText.textContent = d.accText;
            if (qAccBar) qAccBar.style.width = d.accPct;
            if (qStatus) qStatus.textContent = d.status;
        });
    });

    // ── Live Flask Sentiment Analyzer Sandbox ──
    const sentInput = document.getElementById("sentiment-input");
    const sentRunBtn = document.getElementById("sentiment-run-btn");
    const sentBadge = document.getElementById("sent-badge");
    const sentConf = document.getElementById("sent-conf");
    const sentTokens = document.getElementById("sent-tokens");

    async function runSentiment() {
        if (!sentInput || !sentBadge || !sentConf || !sentTokens) return;
        const text = sentInput.value.trim();
        if (!text) return;

        sentRunBtn.disabled = true;
        sentRunBtn.textContent = "...";
        try {
            const res = await fetch("/api/sentiment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });
            const data = await res.json();
            if (!res.ok) {
                sentConf.textContent = data.error || "Error analyzing text";
                return;
            }
            sentBadge.textContent = data.sentiment;
            sentBadge.className = "sent-badge " + (
                data.sentiment === "Positive" ? "sent-pos"
                : data.sentiment === "Negative" ? "sent-neg"
                : "sent-neu"
            );
            const sign = data.score > 0 ? "+" : "";
            sentConf.textContent = `Confidence: ${data.confidence}% · Score: ${sign}${data.score}`;
            sentTokens.innerHTML = "";
            (data.tokens || []).forEach((tok) => {
                const span = document.createElement("span");
                span.className = "sent-token-pill";
                span.textContent = tok;
                sentTokens.appendChild(span);
            });
        } catch {
            sentConf.textContent = "Could not reach /api/sentiment";
        } finally {
            sentRunBtn.disabled = false;
            sentRunBtn.textContent = "Analyze";
        }
    }

    sentRunBtn?.addEventListener("click", runSentiment);
    sentInput?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            runSentiment();
        }
    });
    document.querySelectorAll("#sentiment-samples .sample-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
            if (sentInput) {
                sentInput.value = chip.dataset.text || "";
                runSentiment();
            }
        });
    });
    if (sentInput) runSentiment();

    // ── Proven Skills Filter ──
    const skillFilters = document.querySelectorAll("#skill-filters .filter-btn");
    const provenCards = document.querySelectorAll("#proven-grid .proven-card");
    skillFilters.forEach((btn) => {
        btn.addEventListener("click", () => {
            skillFilters.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const cat = btn.dataset.cat;
            provenCards.forEach((card) => {
                const show = cat === "all" || card.dataset.cat === cat;
                card.classList.toggle("hidden-item", !show);
            });
        });
    });

    // ── Contact Form ──
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    contactForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector("button");
        const btnText = btn.querySelector(".btn-text");
        const btnLoading = btn.querySelector(".btn-loading");
        btnText.style.display = "none";
        btnLoading.style.display = "inline";
        btn.disabled = true;

        const payload = Object.fromEntries(new FormData(contactForm));
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (formStatus) {
                formStatus.textContent = data.message || data.error;
                formStatus.style.color = res.ok ? "var(--teal)" : "var(--danger)";
            }
            if (res.ok) contactForm.reset();
        } catch {
            if (formStatus) {
                formStatus.textContent = "Failed to send message. Try emailing directly.";
                formStatus.style.color = "var(--danger)";
            }
        } finally {
            btnText.style.display = "inline";
            btnLoading.style.display = "none";
            btn.disabled = false;
        }
    });
});
