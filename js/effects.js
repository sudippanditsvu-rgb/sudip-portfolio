/* =========================================
   2. DYNAMIC EFFECTS & 3D ENGINE
========================================= */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* --- A. Moving Typewriter Role Animation --- */
function initMovingTypewriter() {
    const typedRoleEl = document.getElementById("typedRole");
    if (!typedRoleEl || typeof typingRoles === "undefined" || !typingRoles.length) return;

    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function typeLoop() {
        const currentRole = typingRoles[roleIdx];

        if (isDeleting) {
            typedRoleEl.textContent = currentRole.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typedRoleEl.textContent = currentRole.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 40 : 72;

        if (!isDeleting && charIdx === currentRole.length) {
            speed = 1900;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % typingRoles.length;
            speed = 320;
        }

        setTimeout(typeLoop, speed);
    }

    typeLoop();
}

/* --- B. Universal 3D Tilt & Spotlight Engine --- */
function bind3DTiltCards() {
    if (prefersReducedMotion.matches) return;

    document.querySelectorAll(".tilt-card").forEach(function (card) {
        if (card.dataset.tiltBound === "true") return;
        card.dataset.tiltBound = "true";

        card.addEventListener("pointermove", function (e) {
            if (e.pointerType === "touch") return;

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        });

        card.addEventListener("pointerleave", function () {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        });
    });
}

/* --- C. Interactive Computer Science Background Canvas --- */
function initCSCanvas() {
    const csCanvas = document.getElementById("cs-canvas");
    if (!csCanvas || prefersReducedMotion.matches) return;

    const ctx = csCanvas.getContext("2d");
    let width = (csCanvas.width = window.innerWidth);
    let height = (csCanvas.height = window.innerHeight);

    const mouse = { x: null, y: null, radius: 145 };
    const codeGlyphs = ["0", "1", "{}", "</>", "λ", "Σ", "0x1", "AI"];
    let accentRGB = "139, 92, 246";

    function syncCanvasThemeColor() {
        const computed = getComputedStyle(document.documentElement)
            .getPropertyValue("--accent-rgb")
            .trim();
        if (computed) accentRGB = computed;
    }

    syncCanvasThemeColor();

    class CSNode {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.65;
            this.vy = (Math.random() - 0.5) * 0.65;
            this.radius = Math.random() * 2.2 + 1.4;
            this.isGlyph = Math.random() < 0.24;
            this.glyph = codeGlyphs[Math.floor(Math.random() * codeGlyphs.length)];
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius && dist > 0) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    this.x -= (dx / dist) * force * 1.4;
                    this.y -= (dy / dist) * force * 1.4;
                }
            }
        }

        draw() {
            if (this.isGlyph) {
                ctx.font = "600 11px ui-monospace, SFMono-Regular, Menlo, monospace";
                ctx.fillStyle = `rgba(${accentRGB}, 0.42)`;
                ctx.fillText(this.glyph, this.x, this.y);
            } else {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${accentRGB}, 0.55)`;
                ctx.fill();
            }
        }
    }

    let nodes = [];

    function initNodes() {
        const count = Math.min(75, Math.floor((width * height) / 17000));
        nodes = Array.from({ length: count }, () => new CSNode());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < nodes.length; i++) {
            nodes[i].update();
            nodes[i].draw();

            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.hypot(dx, dy);

                if (dist < 135) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${accentRGB}, ${(1 - dist / 135) * 0.24})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.stroke();
                }
            }

            if (mouse.x !== null && mouse.y !== null) {
                const distMouse = Math.hypot(nodes[i].x - mouse.x, nodes[i].y - mouse.y);
                if (distMouse < mouse.radius) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${accentRGB}, ${(1 - distMouse / mouse.radius) * 0.45})`;
                    ctx.lineWidth = 1.2;
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener("resize", function () {
        width = csCanvas.width = window.innerWidth;
        height = csCanvas.height = window.innerHeight;
        initNodes();
    });

    window.addEventListener("pointermove", function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener("pointerleave", function () {
        mouse.x = null;
        mouse.y = null;
    });

    const themeObserver = new MutationObserver(syncCanvasThemeColor);
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
    });

    initNodes();
    animate();
}

/* --- D. Hero 3D Portrait Interaction & Mobile Gyroscope --- */
function initHero3DCard() {
    const hero3DCard = document.getElementById("hero3DCard");
    if (!hero3DCard) return;

    let animationFrame = null;
    let activeTouchPointer = null;
    let deviceTiltEnabled = false;
    let orientationBaseline = null;
    const maxTilt = prefersReducedMotion.matches ? 4 : 12;
    const motionToggle = document.getElementById("motionToggle");

    function reset3DCard() {
        if (animationFrame) cancelAnimationFrame(animationFrame);
        activeTouchPointer = null;
        hero3DCard.style.transform = "rotateX(0deg) rotateY(0deg)";
    }

    function setCardTilt(hPos, vPos) {
        if (animationFrame) cancelAnimationFrame(animationFrame);
        animationFrame = requestAnimationFrame(function () {
            hero3DCard.style.transform = `rotateX(${-vPos * maxTilt}deg) rotateY(${hPos * maxTilt}deg)`;
        });
    }

    function update3DCard(event) {
        if (event.pointerType === "touch" && event.pointerId !== activeTouchPointer) return;
        const rect = hero3DCard.getBoundingClientRect();
        const hPos = Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)));
        const vPos = Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)));
        setCardTilt(hPos, vPos);
    }

    hero3DCard.addEventListener("pointerdown", function (e) {
        if (e.pointerType !== "touch" || e.target.closest("#motionToggle")) return;
        activeTouchPointer = e.pointerId;
        hero3DCard.setPointerCapture(e.pointerId);
        update3DCard(e);
    });

    hero3DCard.addEventListener("pointermove", update3DCard);
    hero3DCard.addEventListener("pointerup", reset3DCard);
    hero3DCard.addEventListener("pointercancel", reset3DCard);
    hero3DCard.addEventListener("pointerleave", function (e) {
        if (e.pointerType !== "touch") reset3DCard();
    });

    function handleDeviceOrientation(e) {
        if (activeTouchPointer !== null || e.beta === null || e.gamma === null) return;
        if (!orientationBaseline) {
            orientationBaseline = { beta: e.beta, gamma: e.gamma };
            return;
        }
        const hPos = Math.max(-1, Math.min(1, (e.gamma - orientationBaseline.gamma) / 20));
        const vPos = Math.max(-1, Math.min(1, (e.beta - orientationBaseline.beta) / 20));
        setCardTilt(hPos, vPos);
    }

    if (motionToggle && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0)) {
        motionToggle.hidden = false;
        motionToggle.addEventListener("click", async function () {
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
                if (typeof DeviceOrientationEvent.requestPermission === "function" &&
                    await DeviceOrientationEvent.requestPermission() !== "granted") {
                    motionToggle.textContent = "Tilt permission denied";
                    return;
                }
                orientationBaseline = null;
                window.addEventListener("deviceorientation", handleDeviceOrientation, { passive: true });
                deviceTiltEnabled = true;
                motionToggle.textContent = "Phone tilt on";
                motionToggle.setAttribute("aria-pressed", "true");
            } catch (err) {
                motionToggle.textContent = "Tilt unavailable";
            }
        });
    }
}

/* --- E. Scroll Reveal Observer --- */
function initScrollReveals() {
    const animatedElements = document.querySelectorAll("[data-aos]");
    if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
        document.documentElement.classList.add("motion-enabled");

        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

        animatedElements.forEach(function (el) {
            const delay = Number(el.dataset.aosDelay);
            const duration = Number(el.dataset.aosDuration);
            el.style.setProperty("--aos-delay", `${Number.isFinite(delay) ? delay : 0}ms`);
            el.style.setProperty("--aos-duration", `${Number.isFinite(duration) && duration > 0 ? duration : 800}ms`);
            revealObserver.observe(el);
        });
    }
}