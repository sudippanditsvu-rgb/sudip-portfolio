/* =========================================
   3. MAIN APPLICATION CONTROLLER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. Navbar & Scroll Progress
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const header = document.querySelector(".header");
    const scrollProgress = document.getElementById("scrollProgress");

    function updateScrollUI() {
        header.classList.toggle("scrolled", window.scrollY > 24);
        if (scrollProgress) {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            scrollProgress.style.width = `${progress}%`;
        }
    }

    updateScrollUI();
    window.addEventListener("scroll", updateScrollUI, { passive: true });

    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });


    // 2. Render Skills
    const skillsContainer = document.getElementById("skillsContainer");
    if (skillsContainer && typeof skillData !== "undefined") {
        skillData.forEach(function (item, index) {
            const skillCard = document.createElement("div");
            skillCard.classList.add("skill-card", "tilt-card");
            skillCard.setAttribute("data-aos", "fade-up");
            skillCard.setAttribute("data-aos-delay", index * 100);

            const skillTags = item.skills.map(s => `<span class="skill-tag">${s}</span>`).join("");
            skillCard.innerHTML = `
                <h3>${item.category}</h3>
                <div class="skill-list">${skillTags}</div>
            `;
            skillsContainer.appendChild(skillCard);
        });
    }


    // 3. Render Projects (Including Multi-Portfolio Card)
    const projectsContainer = document.getElementById("projectsContainer");
    if (projectsContainer && typeof projectData !== "undefined") {
        projectData.forEach(function (project, index) {
            const projectCard = document.createElement("div");
            projectCard.classList.add("project-card", "tilt-card");
            projectCard.setAttribute("data-aos", "fade-up");
            projectCard.setAttribute("data-aos-delay", index * 120);

            const technologyTags = project.technologies.map(t => `<span class="project-tech">${t}</span>`).join("");
            const isCompleted = project.status.toLowerCase() === "completed";

            let actionLinksHTML = "";

            if (Array.isArray(project.subPortfolios) && project.subPortfolios.length > 0) {
                const subItems = project.subPortfolios.map(sp => `
                    <div class="sub-portfolio-item">
                        <div class="sub-portfolio-info">
                            <h4>${sp.name}</h4>
                            <span>${sp.role}</span>
                        </div>
                        <div class="sub-portfolio-actions">
                            <a href="${sp.demo || '#'}"
                               class="project-link ${sp.demo ? '' : 'disabled-link'}"
                               ${sp.demo ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true" tabindex="-1"'}>
                               ${sp.demo ? 'Live ↗' : 'Live (Soon)'}
                            </a>
                            <a href="${sp.github || '#'}"
                               class="project-link ${sp.github ? '' : 'disabled-link'}"
                               ${sp.github ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true" tabindex="-1"'}>
                               Git Code ↗
                            </a>
                        </div>
                    </div>
                `).join("");

                actionLinksHTML = `<div class="sub-portfolios-grid">${subItems}</div>`;
            } else {
                actionLinksHTML = `
                    <div class="project-links">
                        <a href="${project.demo || '#'}"
                           class="project-link ${project.demo ? '' : 'disabled-link'}"
                           ${project.demo ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true" tabindex="-1"'}>
                           ${project.demo ? 'Live Demo ↗' : 'Live Demo (Soon)'}
                        </a>
                        <a href="${project.github || '#'}"
                           class="project-link ${project.github ? '' : 'disabled-link'}"
                           ${project.github ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true" tabindex="-1"'}>
                           Source Code ↗
                        </a>
                    </div>
                `;
            }

            projectCard.innerHTML = `
                <div class="project-preview">
                    <div class="preview-header">
                        <div class="preview-dots"><span></span><span></span><span></span></div>
                        <span class="preview-label">RUNTIME // 0${index + 1}</span>
                    </div>
                    <code class="preview-code">&gt; ${project.codeSnippet}</code>
                </div>

                <div class="project-content">
                    <div class="project-top">
                        <span class="project-number">0${index + 1}</span>
                        <span class="project-status ${isCompleted ? 'status-completed' : ''}">${project.status}</span>
                    </div>

                    <h3>${project.title}</h3>
                    <p>${project.description}</p>

                    <div class="project-technologies">${technologyTags}</div>
                    ${actionLinksHTML}
                </div>
            `;

            projectsContainer.appendChild(projectCard);
        });
    }


    // 4. Render Internships
    const experienceContainer = document.getElementById("experienceContainer");
    if (experienceContainer && typeof internshipData !== "undefined") {
        internshipData.forEach(function (internship, index) {
            const experienceCard = document.createElement("div");
            experienceCard.classList.add("experience-card", "tilt-card");
            experienceCard.setAttribute("data-aos", "fade-up");
            experienceCard.setAttribute("data-aos-delay", index * 150);

            const technologyTags = internship.technologies.map(t => `<span class="experience-tech">${t}</span>`).join("");
            const certificateContent = internship.certificateLink
                ? `<a href="${internship.certificateLink}" target="_blank" rel="noopener noreferrer" class="certificate-link">View Certificate ↗</a>`
                : `<span class="certificate-pending">Certificate will be added soon</span>`;

            experienceCard.innerHTML = `
                <div class="experience-content">
                    <div class="experience-top">
                        <span class="experience-number">0${index + 1}</span>
                        <span class="experience-duration">${internship.duration}</span>
                    </div>
                    <h3>${internship.title}</h3>
                    <h4>${internship.company}</h4>
                    <p>${internship.description}</p>
                    <div class="experience-technologies">${technologyTags}</div>
                    <div class="certificate-section">
                        <h5>Certificate</h5>
                        ${certificateContent}
                    </div>
                </div>
            `;
            experienceContainer.appendChild(experienceCard);
        });
    }


    // 5. Initialize Effects & Animations
    initMovingTypewriter();
    initCSCanvas();
    initHero3DCard();
    bind3DTiltCards();
    initScrollReveals();


    // 6. Theme Switcher
    const themeToggle = document.getElementById("themeToggle");
    const themeMenu = document.getElementById("themeMenu");
    const themeIcon = document.getElementById("themeIcon");
    const themeOptions = document.querySelectorAll(".theme-option");
    const availableThemes = ["dark", "light", "ocean", "emerald"];
    const themeIcons = { dark: "◐", light: "☀", ocean: "🌊", emerald: "🌿" };

    function applyTheme(theme) {
        if (!availableThemes.includes(theme)) theme = "dark";
        document.documentElement.setAttribute("data-theme", theme);
        themeIcon.textContent = themeIcons[theme];
        localStorage.setItem("portfolioTheme", theme);

        themeOptions.forEach(option => {
            const isActive = option.dataset.theme === theme;
            option.classList.toggle("active", isActive);
            option.setAttribute("aria-pressed", isActive);
        });
    }

    applyTheme(localStorage.getItem("portfolioTheme") || "dark");

    themeToggle.addEventListener("click", function () {
        const isOpen = themeMenu.classList.toggle("show");
        themeToggle.setAttribute("aria-expanded", isOpen);
    });

    themeOptions.forEach(option => {
        option.addEventListener("click", function () {
            applyTheme(this.dataset.theme);
            themeMenu.classList.remove("show");
            themeToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".theme-switcher")) {
            themeMenu.classList.remove("show");
            themeToggle.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            themeMenu.classList.remove("show");
            themeToggle.setAttribute("aria-expanded", "false");
        }
    });


    // 7. EmailJS Contact Form
    if (typeof emailjs !== "undefined") {
        emailjs.init({ publicKey: "n3kQuyVRyks8HM8Pd" });
    }

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");
    const submitButton = contactForm.querySelector(".contact-btn");

    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please fill in all fields.";
            return;
        }
        if (name.length < 2) {
            formMessage.textContent = "Please enter a valid name.";
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            formMessage.textContent = "Please enter a valid email address.";
            return;
        }
        if (message.length < 10) {
            formMessage.textContent = "Message must contain at least 10 characters.";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        formMessage.textContent = "";

        try {
            await emailjs.send("service_oz6138n", "template_lk47pid", {
                name, email, subject, message
            });
            formMessage.textContent = "Message sent successfully! Thank you for contacting me.";
            formMessage.style.color = "#22c55e";
            contactForm.reset();
        } catch (error) {
            console.error("EmailJS Error:", error);
            formMessage.textContent = "Message could not be sent. Please try again.";
            formMessage.style.color = "#ef4444";
        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = 'Send Message <span>↗</span>';
        }
    });


    // 8. Dynamic Copyright Year
    document.getElementById("currentYear").textContent = new Date().getFullYear();
});