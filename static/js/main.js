/* ══════════════════════════════════════════════
   Parth Sethi — Portfolio JavaScript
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
        const current = html.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        if (themeIcon) themeIcon.textContent = next === "dark" ? "🌙" : "☀️";
    });

    // ── Navbar Scroll Effect ──
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 60);
        }
    });

    // ── Mobile Nav Toggle ──
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    navToggle?.addEventListener("click", () => {
        navLinks?.classList.toggle("active");
    });
    navLinks?.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => navLinks.classList.remove("active"));
    });

    // ── Typing Animation ──
    const taglines = window.TAGLINES || ["Data Scientist", "ML Engineer", "Full-Stack Builder"];
    const typingEl = document.getElementById("typing-text");
    let taglineIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeLoop() {
        if (!typingEl) return;
        const current = taglines[taglineIndex];

        if (!deleting) {
            typingEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(typeLoop, 2000);
                return;
            }
            setTimeout(typeLoop, 80);
        } else {
            typingEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                deleting = false;
                taglineIndex = (taglineIndex + 1) % taglines.length;
                setTimeout(typeLoop, 400);
                return;
            }
            setTimeout(typeLoop, 40);
        }
    }
    typeLoop();

    // ── Particle Canvas ──
    const canvas = document.getElementById("particle-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particles = [];
        const particleCount = 60;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.radius = Math.random() * 2 + 0.5;
                this.opacity = Math.random() * 0.4 + 0.1;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            draw() {
                const theme = html.getAttribute("data-theme");
                const color = theme === "dark"
                    ? `rgba(108, 99, 255, ${this.opacity})`
                    : `rgba(90, 82, 224, ${this.opacity * 0.6})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function drawConnections() {
            const theme = html.getAttribute("data-theme");
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 150) {
                        const opacity = (1 - dist / 150) * 0.15;
                        const color = theme === "dark"
                            ? `rgba(108, 99, 255, ${opacity})`
                            : `rgba(90, 82, 224, ${opacity * 0.5})`;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = color;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            drawConnections();
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // ── Scroll Fade-in Animations ──
    const fadeElements = document.querySelectorAll(
        ".project-card, .skill-group, .timeline-item, .stat, .about-card, .contact-item, .contact-form"
    );
    fadeElements.forEach(el => el.classList.add("fade-in"));

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    fadeElements.forEach(el => observer.observe(el));

    // ── Animated Counters ──
    const counters = document.querySelectorAll(".stat-number[data-count]");
    const counterObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseFloat(el.dataset.count);
                    const isDecimal = target % 1 !== 0;
                    const duration = 1500;
                    const start = performance.now();

                    function animate(now) {
                        const elapsed = now - start;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
                        const current = target * eased;
                        el.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);
                        if (progress < 1) requestAnimationFrame(animate);
                        else el.textContent = isDecimal ? target.toFixed(2) : target;
                    }
                    requestAnimationFrame(animate);
                    counterObserver.unobserve(el);
                }
            });
        },
        { threshold: 0.5 }
    );
    counters.forEach(el => counterObserver.observe(el));

    // ── Contact Form ──
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    contactForm?.addEventListener("submit", async e => {
        e.preventDefault();
        const btn = contactForm.querySelector("button");
        const btnText = btn.querySelector(".btn-text");
        const btnLoading = btn.querySelector(".btn-loading");

        btnText.style.display = "none";
        btnLoading.style.display = "inline";
        btn.disabled = true;

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            const result = await res.json();
            if (formStatus) {
                formStatus.textContent = result.message || result.error;
                formStatus.style.color = res.ok
                    ? "var(--accent-secondary)"
                    : "#ff6b6b";
            }
            if (res.ok) contactForm.reset();
        } catch {
            if (formStatus) {
                formStatus.textContent = "Something went wrong. Try again!";
                formStatus.style.color = "#ff6b6b";
            }
        } finally {
            btnText.style.display = "inline";
            btnLoading.style.display = "none";
            btn.disabled = false;
        }
    });

    // ── Smooth Scroll for Anchor Links ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", e => {
            const target = document.querySelector(anchor.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});
