document.addEventListener("DOMContentLoaded", () => {
    // 1. Inject Scroll Progress Bar, Cursor Glow & Back-to-Top Button
    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    document.body.prepend(progressBar);

    const cursorGlow = document.createElement("div");
    cursorGlow.className = "cursor-glow";
    document.body.appendChild(cursorGlow);

    const backToTop = document.createElement("button");
    backToTop.className = "back-to-top";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(backToTop);

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 2. Scroll Reveals, Header Shrink, Progress Bar & Legal Scrollspy
    const reveals = document.querySelectorAll(".reveal");
    const header = document.querySelector("header");
    const legalPills = document.querySelectorAll(".legal-pill");
    const legalSections = document.querySelectorAll("#popi, #paia, #disclaimer, #resources");

    const handleScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${scrollPercent}%`;

        if (header) {
            header.classList.toggle("scrolled", scrollTop > 40);
        }

        backToTop.classList.toggle("visible", scrollTop > 420);

        const windowHeight = window.innerHeight;
        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - 85) {
                reveal.classList.add("active");
            }
        });

        if (legalPills.length > 0 && legalSections.length > 0) {
            let currentId = "popi";
            legalSections.forEach((sec) => {
                if (sec.getBoundingClientRect().top <= 180) {
                    currentId = sec.id;
                }
            });
            legalPills.forEach((pill) => {
                pill.classList.toggle("active", pill.getAttribute("href") === `#${currentId}`);
            });
        }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    // 3. Interactive Cursor Glow & Card Spotlight Tracking
    window.addEventListener("mousemove", (e) => {
        cursorGlow.classList.add("active");
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });

    const spotlightCards = document.querySelectorAll(".icon-list li, .hero-pillar, .precinct-node");
    spotlightCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
            card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        });
    });

    // 4. Mobile Menu & Dropdown Toggle
    const mobileToggle = document.querySelector(".mobile-menu-toggle");
    const nav = document.querySelector("nav");

    if (mobileToggle && nav) {
        mobileToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("mobile-active");
            const icon = mobileToggle.querySelector("i");
            if (icon) {
                icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
            }
        });
    }

    const dropdowns = document.querySelectorAll(".dropdown");
    dropdowns.forEach((dropdown) => {
        dropdown.addEventListener("click", function (e) {
            if (window.innerWidth <= 900) {
                if (e.target.classList.contains("dropbtn") || e.target.closest(".dropbtn")) {
                    e.preventDefault();
                }
                this.classList.toggle("active");
            }
        });
    });

    // 5. Practice Area Category Filtering (index.html)
    const filterBtns = document.querySelectorAll(".filter-btn");
    const serviceItems = document.querySelectorAll(".icon-list li[data-category]");

    if (filterBtns.length > 0 && serviceItems.length > 0) {
        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                const category = btn.getAttribute("data-filter");

                serviceItems.forEach((item) => {
                    const itemCat = item.getAttribute("data-category");
                    const matches = category === "all" || itemCat === category;
                    item.style.display = matches ? "flex" : "none";
                });
            });
        });
    }

    // 6. Contact Form Pre-fill & Interactive Submission (contact.html)
    const inquiryPills = document.querySelectorAll(".inquiry-pill");
    const subjectInput = document.querySelector('input[name="subject"], select[name="subject"]');
    const contactForm = document.querySelector(".contact-form");

    if (inquiryPills.length > 0) {
        inquiryPills.forEach((pill) => {
            pill.addEventListener("click", () => {
                inquiryPills.forEach((p) => p.classList.remove("active"));
                pill.classList.add("active");
                const mode = pill.getAttribute("data-mode");
                if (subjectInput && mode === "correspondent" && !subjectInput.value) {
                    subjectInput.value = "Correspondent Services Instruction";
                }
            });
        });
    }

    const params = new URLSearchParams(window.location.search);
    const prefillService = params.get("service");
    const prefillType = params.get("type");
    if (prefillService && subjectInput) {
        subjectInput.value = prefillService;
    }
    if (prefillType === "correspondent" && inquiryPills.length > 1) {
        inquiryPills.forEach((p) => p.classList.remove("active"));
        inquiryPills[1].classList.add("active");
    }

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const name = formData.get("name") || "Client";
            const email = formData.get("email") || "";
            const subject = formData.get("subject") || "Website Legal Enquiry";
            const message = formData.get("message") || "";

            const statusEl = document.getElementById("form-status");
            if (statusEl) {
                statusEl.classList.add("visible");
                statusEl.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--gold);"></i> Thank you, <strong>${name}</strong>. Your enquiry regarding <em>${subject}</em> has been prepared for our office.`;
            }

            const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nMatter / Subject: ${subject}\n\nEnquiry Details:\n${message}`);
            window.location.href = `mailto:admin@wwlaw.co.za?subject=${encodeURIComponent(subject + " - " + name)}&body=${mailtoBody}`;
        });
    }

    // 7. Ambient Gold Dust Canvas in Hero
    const canvas = document.getElementById("hero-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let width = (canvas.width = canvas.offsetWidth);
        let height = (canvas.height = canvas.offsetHeight);

        window.addEventListener("resize", () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        });

        const particles = Array.from({ length: 38 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 2 + 0.6,
            vx: (Math.random() - 0.5) * 0.25,
            vy: -Math.random() * 0.35 - 0.1,
            alpha: Math.random() * 0.55 + 0.15
        }));

        const animateParticles = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.y < 0) p.y = height;
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(197, 160, 89, ${p.alpha})`;
                ctx.fill();
            });
            requestAnimationFrame(animateParticles);
        };
        animateParticles();
    }
});
