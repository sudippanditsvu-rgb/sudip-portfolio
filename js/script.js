const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.querySelector(".header");

function updateHeaderBackground() {
    header.classList.toggle("scrolled", window.scrollY > 24);
}

updateHeaderBackground();
window.addEventListener("scroll", updateHeaderBackground, { passive: true });

// Open and close mobile menu
menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu when a navigation link is clicked
const navItems = navLinks.querySelectorAll("a");

navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// Skills data

const skillData = [
    {
        category: "Frontend Development",
        skills: ["HTML", "CSS", "JavaScript", "Bootstrap"]
    },
    {
        category: "Programming",
        skills: ["Python", "C"]
    },
    {
        category: "Database & Tools",
        skills: ["SQL", "Git", "GitHub"]
    },
    {
        category: "Emerging Technologies",
        skills: ["AI/ML", "Generative AI"]
    }
];

const skillsContainer = document.getElementById("skillsContainer");

skillData.forEach(function (item, index) {

    const skillCard = document.createElement("div");

    skillCard.classList.add("skill-card");

    // AOS animation settings
    skillCard.setAttribute("data-aos", "fade-up");
    skillCard.setAttribute("data-aos-delay", index * 100);
    skillCard.setAttribute("data-aos-duration", "800");

    const skillTags = item.skills.map(function (skill) {
        return `<span class="skill-tag">${skill}</span>`;
    }).join("");

    skillCard.innerHTML = `
        <h3>${item.category}</h3>
        <div class="skill-list">
            ${skillTags}
        </div>
    `;

    skillsContainer.appendChild(skillCard);
});

// Projects Data
const projectData = [
    {
        title: "Personal Portfolio",
        description: "A personal portfolio website to showcase my skills, education and development journey.",
        technologies: ["HTML", "CSS", "JavaScript"],
        status: "In Progress",
        demo: "https://sudippanditsvu-rgb.github.io/sudip-portfolio/",
        github: "https://github.com/sudippanditsvu-rgb/sudip-portfolio"
    },
    {
        title: "Prompttrase",
        description: "Gen AI prompt experimentation and evaluation assistant built with Python.",
        technologies: ["Python", "Generative AI"],
        status: "In Progress",
        demo: "",
        github: ""
    }
];


// Display Projects
const projectsContainer = document.getElementById("projectsContainer");

projectData.forEach(function(project, index) {

    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card");

    projectCard.setAttribute("data-aos", "fade-up");
    projectCard.setAttribute("data-aos-delay", index * 150);

    const technologyTags = project.technologies.map(function(tech) {
        return `<span class="project-tech">${tech}</span>`;
    }).join("");

    projectCard.innerHTML = `
        <div class="project-preview">
            <span class="preview-label">PROJECT PREVIEW</span>
            <div class="preview-window">
                <div class="preview-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <div class="preview-lines">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
        <div class="project-content">

            <div class="project-top">
                <span class="project-number">0${index + 1}</span>
                <span class="project-status">${project.status}</span>
            </div>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="project-technologies">
                ${technologyTags}
            </div>

            <div class="project-links">
                <a href="${project.demo || '#'}"
                   class="project-link ${project.demo ? '' : 'disabled-link'}"
                   ${project.demo ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true"'}
                   ${project.demo ? '' : 'tabindex="-1"'}>
                   Live Demo ↗
                </a>

                <a href="${project.github || '#'}"
                   class="project-link ${project.github ? '' : 'disabled-link'}"
                   ${project.github ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true"'}
                   ${project.github ? '' : 'tabindex="-1"'}>
                   Source Code ↗
                </a>
            </div>

        </div>
    `;

    projectsContainer.appendChild(projectCard);

});


// Internship Experience Data
const internshipData = [
    {
        title: "IoT Internship",
        company: "ARDENT Computech",
        duration: "7 Days",
        description: "Worked on a Smart Street Lighting System using IoT sensors, hardware components and automation.",
        technologies: ["IoT", "Sensors", "Automation"],
        certificateImage: "",
        certificateLink: ""
    },
    {
        title: "Android Development Internship",
        company: "ARDENT Computech",
        duration: "1 Dec 2023 – 30 Dec 2023",
        description: "Worked on an Android News App using Java, including news categories and API-based news fetching.",
        technologies: ["Java", "Android", "API"],
        certificateImage: "",
        certificateLink: "https://certificate.ardentsoftware.co.in/generate/86497"
    },
    {
        title: "Data Analysis Internship",
        company: "ARDENT Computech",
        duration: "10 Aug 2025 – 10 Nov 2025",
        description: "Completed an internship in Data Analysis at ARDENT Computech.",
        technologies: ["Data Analysis"],
        certificateImage: "",
        certificateLink: "https://certificate.ardentsoftware.co.in/generate/187061"
    }
];


// Display Internship Cards
const experienceContainer = document.getElementById("experienceContainer");

internshipData.forEach(function(internship, index) {

    const experienceCard = document.createElement("div");
    experienceCard.classList.add("experience-card");

    experienceCard.setAttribute("data-aos", "fade-up");
    experienceCard.setAttribute("data-aos-delay", index * 150);

    const technologyTags = internship.technologies.map(function(tech) {
        return `<span class="experience-tech">${tech}</span>`;
    }).join("");

    // Certificate image or link
    let certificateContent = "";

    if (internship.certificateImage) {
        certificateContent = `
            <a href="${internship.certificateImage}"
               target="_blank"
               rel="noopener noreferrer"
               class="certificate-image-link">
                <img src="${internship.certificateImage}"
                     alt="${internship.title} Certificate">
            </a>
        `;
    }

    if (internship.certificateLink) {
        certificateContent += `
            <a href="${internship.certificateLink}"
               target="_blank"
               rel="noopener noreferrer"
               class="certificate-link">
                View Certificate ↗
            </a>
        `;
    }

    if (!internship.certificateImage && !internship.certificateLink) {
        certificateContent = `
            <span class="certificate-pending">
                Certificate will be added soon
            </span>
        `;
    }

    experienceCard.innerHTML = `
        <div class="experience-content">

            <div class="experience-top">
                <span class="experience-number">0${index + 1}</span>
                <span class="experience-duration">${internship.duration}</span>
            </div>

            <h3>${internship.title}</h3>

            <h4>${internship.company}</h4>

            <p>${internship.description}</p>

            <div class="experience-technologies">
                ${technologyTags}
            </div>

            <div class="certificate-section">
                <h5>Certificate</h5>
                ${certificateContent}
            </div>

        </div>
    `;

    experienceContainer.appendChild(experienceCard);

});

// Reveal marked elements as they enter the viewport without an external library.
const animatedElements = document.querySelectorAll("[data-aos]");
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
    document.documentElement.classList.add("motion-enabled");

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    });

    animatedElements.forEach(function (element) {
        const delay = Number(element.dataset.aosDelay);
        const duration = Number(element.dataset.aosDuration);

        element.style.setProperty(
            "--aos-delay",
            `${Number.isFinite(delay) ? delay : 0}ms`
        );
        element.style.setProperty(
            "--aos-duration",
            `${Number.isFinite(duration) && duration > 0 ? duration : 800}ms`
        );

        revealObserver.observe(element);
    });
}



/* =========================================
   EMAILJS CONTACT FORM
========================================= */

// EmailJS initialization
emailjs.init({
    publicKey: "n3kQuyVRyks8HM8Pd"
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const submitButton = contactForm.querySelector(".contact-btn");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Basic validation
    if (!name || !email || !subject || !message) {
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (name.length < 2) {
        formMessage.textContent = "Please enter a valid name.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    if (message.length < 10) {
        formMessage.textContent = "Message must contain at least 10 characters.";
        return;
    }

    // Sending email
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formMessage.textContent = "";

    try {

        await emailjs.send(
            "service_oz6138n",
            "template_lk47pid",
            {
                name: name,
                email: email,
                subject: subject,
                message: message
            }
        );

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



// Dynamic Copyright Year
const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


/* =========================================
   PORTFOLIO THEME SWITCHER
========================================= */

const themeToggle = document.getElementById("themeToggle");
const themeMenu = document.getElementById("themeMenu");
const themeIcon = document.getElementById("themeIcon");
const themeOptions = document.querySelectorAll(".theme-option");

const availableThemes = ["dark", "light", "ocean", "emerald"];

const themeIcons = {
    dark: "◐",
    light: "☀",
    ocean: "🌊",
    emerald: "🌿"
};

// Apply selected theme
function applyTheme(theme) {

    if (!availableThemes.includes(theme)) {
        theme = "dark";
    }

    document.documentElement.setAttribute("data-theme", theme);

    themeIcon.textContent = themeIcons[theme];

    // Save selected theme
    localStorage.setItem("portfolioTheme", theme);

    // Update active theme option
    themeOptions.forEach(option => {
        const isActive = option.dataset.theme === theme;

        option.classList.toggle("active", isActive);
        option.setAttribute("aria-pressed", isActive);
    });
}

// Load saved theme
const savedTheme = localStorage.getItem("portfolioTheme") || "dark";

applyTheme(savedTheme);


// Open and close theme menu
themeToggle.addEventListener("click", function () {

    const isOpen = themeMenu.classList.toggle("show");

    themeToggle.setAttribute("aria-expanded", isOpen);
});


// Select a theme
themeOptions.forEach(option => {

    option.addEventListener("click", function () {

        const selectedTheme = this.dataset.theme;

        applyTheme(selectedTheme);

        themeMenu.classList.remove("show");
        themeToggle.setAttribute("aria-expanded", "false");
    });

});


// Close menu when clicking outside
document.addEventListener("click", function (event) {

    if (
        !event.target.closest(".theme-switcher")
    ) {
        themeMenu.classList.remove("show");
        themeToggle.setAttribute("aria-expanded", "false");
    }

});


// Close menu with Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        themeMenu.classList.remove("show");
        themeToggle.setAttribute("aria-expanded", "false");
    }

});





/* =========================================
   3D PROFILE IMAGE INTERACTION
========================================= */

const hero3DCard = document.getElementById("hero3DCard");

if (hero3DCard) {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let animationFrame = null;
    let activeTouchPointer = null;
    let deviceTiltEnabled = false;
    let orientationBaseline = null;
    const maxTilt = reducedMotion.matches ? 4 : 12;
    const motionToggle = document.getElementById("motionToggle");

    function reset3DCard() {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        activeTouchPointer = null;

        hero3DCard.style.transform =
            "rotateX(0deg) rotateY(0deg)";

        hero3DCard.style.setProperty(
            "--mouse-x",
            "50%"
        );

        hero3DCard.style.setProperty(
            "--mouse-y",
            "50%"
        );

    }

    function setCardTilt(horizontalPosition, verticalPosition) {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

        animationFrame = requestAnimationFrame(function() {
            hero3DCard.style.transform =
                `rotateX(${-verticalPosition * maxTilt}deg) rotateY(${horizontalPosition * maxTilt}deg)`;
            hero3DCard.style.setProperty(
                "--mouse-x",
                `${(horizontalPosition + 1) * 50}%`
            );
            hero3DCard.style.setProperty(
                "--mouse-y",
                `${(verticalPosition + 1) * 50}%`
            );
        });
    }

    function update3DCard(event) {
        if (
            event.pointerType === "touch" &&
            event.pointerId !== activeTouchPointer
        ) {
            return;
        }

        const rect = hero3DCard.getBoundingClientRect();
        const horizontalPosition = Math.max(
            -1,
            Math.min(1, (event.clientX - rect.left - rect.width / 2) / (rect.width / 2))
        );
        const verticalPosition = Math.max(
            -1,
            Math.min(1, (event.clientY - rect.top - rect.height / 2) / (rect.height / 2))
        );

        setCardTilt(horizontalPosition, verticalPosition);
    }

    hero3DCard.addEventListener("pointerdown", function(event) {
        if (
            event.pointerType !== "touch" ||
            event.target.closest("#motionToggle")
        ) {
            return;
        }

        activeTouchPointer = event.pointerId;
        hero3DCard.setPointerCapture(event.pointerId);
        update3DCard(event);
    });

    hero3DCard.addEventListener("pointermove", function(event) {
        if (event.pointerType !== "touch" || event.pointerId === activeTouchPointer) {
            update3DCard(event);
        }
    });

    hero3DCard.addEventListener("pointerup", function(event) {
        if (event.pointerType !== "touch" || event.pointerId === activeTouchPointer) {
            reset3DCard();
        }
    });

    hero3DCard.addEventListener("pointercancel", reset3DCard);
    hero3DCard.addEventListener("lostpointercapture", function(event) {
        if (event.pointerId === activeTouchPointer) {
            reset3DCard();
        }
    });

    hero3DCard.addEventListener("pointerleave", function(event) {
        if (event.pointerType !== "touch") {
            reset3DCard();
        }
    });

    function handleDeviceOrientation(event) {
        if (
            activeTouchPointer !== null ||
            event.beta === null ||
            event.gamma === null
        ) {
            return;
        }

        if (!orientationBaseline) {
            orientationBaseline = {
                beta: event.beta,
                gamma: event.gamma
            };
            return;
        }

        const horizontalPosition = Math.max(
            -1,
            Math.min(1, (event.gamma - orientationBaseline.gamma) / 20)
        );
        const verticalPosition = Math.max(
            -1,
            Math.min(1, (event.beta - orientationBaseline.beta) / 20)
        );

        setCardTilt(horizontalPosition, verticalPosition);
    }

    if (
        motionToggle &&
        (
            window.matchMedia("(any-pointer: coarse)").matches ||
            navigator.maxTouchPoints > 0
        )
    ) {
        motionToggle.hidden = false;

        if (!("DeviceOrientationEvent" in window)) {
            motionToggle.textContent = "Tilt unavailable";
            motionToggle.disabled = true;
        } else if (!window.isSecureContext) {
            motionToggle.textContent = "Tilt needs HTTPS";
            motionToggle.disabled = true;
        } else if (
            typeof DeviceOrientationEvent.requestPermission !== "function"
        ) {
            window.addEventListener(
                "deviceorientation",
                handleDeviceOrientation,
                { passive: true }
            );
            deviceTiltEnabled = true;
            motionToggle.textContent = "Phone tilt on";
            motionToggle.setAttribute("aria-pressed", "true");
        }

        motionToggle.addEventListener("click", async function() {
            if (deviceTiltEnabled) {
                window.removeEventListener("deviceorientation", handleDeviceOrientation);
                deviceTiltEnabled = false;
                orientationBaseline = null;
                motionToggle.textContent = "Enable phone tilt";
                motionToggle.setAttribute("aria-pressed", "false");
                reset3DCard();
                return;
            }

            try {
                if (
                    typeof DeviceOrientationEvent.requestPermission === "function" &&
                    await DeviceOrientationEvent.requestPermission() !== "granted"
                ) {
                    motionToggle.textContent = "Tilt permission denied";
                    return;
                }

                orientationBaseline = null;
                window.addEventListener(
                    "deviceorientation",
                    handleDeviceOrientation,
                    { passive: true }
                );
                deviceTiltEnabled = true;
                motionToggle.textContent = "Phone tilt on";
                motionToggle.setAttribute("aria-pressed", "true");
            } catch (error) {
                console.error("Could not enable phone tilt:", error);
                motionToggle.textContent = "Tilt unavailable";
                motionToggle.setAttribute("aria-pressed", "false");
            }
        });
    }

}
