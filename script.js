

// CINEMATIC TYPEWRITER EFFECT

const roles = [
    "Aspiring AI Developer",
    "Python Programmer",
    "Tech Enthusiast",
    "Future Innovator"
];

const roleElement = document.querySelector(".hero-content h2");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const textNode = document.createTextNode("");
const dot = document.createElement("span");

dot.className = "typing-dot";
dot.textContent = ".";

roleElement.textContent = "";
roleElement.appendChild(textNode);
roleElement.appendChild(dot);

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        textNode.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1600);
            return;
        }

        setTimeout(typeEffect, 85);

    } else {

        textNode.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

        setTimeout(typeEffect, 45);
    }
}

typeEffect();

// MAGNETIC REPULSION AI ORB

const orbContainer = document.querySelector(".ai-orb-container");

orbContainer.addEventListener("pointermove", (event) => {

    if (event.pointerType !== "mouse") return;

    const rect = orbContainer.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Direction away from mouse
    const dx = centerX - event.clientX;
    const dy = centerY - event.clientY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    const force = Math.max(0, 1 - distance / 350);

    const moveX = (dx / (distance || 1)) * force * 35;
    const moveY = (dy / (distance || 1)) * force * 35;

    orbContainer.style.transform =
        `translate(${moveX}px, ${moveY}px)`;
});

orbContainer.addEventListener("pointerleave", () => {

    orbContainer.style.transform =
        "translate(0px, 0px)";
});

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .skill-card, .project-card, .contact-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});

/* 3D ORB MOUSE INTERACTION */

const orb = document.querySelector(".ai-orb");
const orbArea = document.querySelector(".ai-orb-container");

orbArea.addEventListener("pointermove", (event) => {

    if (event.pointerType !== "mouse") return;

    const rect = orbArea.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 25;
    const rotateX = (0.5 - y) * 25;

    orb.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});

orbArea.addEventListener("pointerleave", () => {

    orb.style.transform = "rotateX(0deg) rotateY(0deg)";

});

/* MOBILE MENU */

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show-menu");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show-menu");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});

/* EDUCATION TIMELINE LIGHTING EFFECT */

const timeline = document.querySelector(".timeline");
const progressLine = document.querySelector(".timeline-progress");
const timelineItems = document.querySelectorAll(".timeline-item");

function updateTimeline() {

    const rect = timeline.getBoundingClientRect();

    const triggerPoint = window.innerHeight * 0.65;

    const progress = Math.max(
        0,
        Math.min(
            100,
            ((triggerPoint - rect.top) / rect.height) * 100
        )
    );

    progressLine.style.height = progress + "%";

    timelineItems.forEach(item => {

        const itemTop = item.getBoundingClientRect().top;

        if (itemTop < triggerPoint) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }

    });

}

window.addEventListener("scroll", updateTimeline);
window.addEventListener("resize", updateTimeline);

updateTimeline();
// CINEMATIC FLOATING PARTICLES

const canvas = document.createElement("canvas");
canvas.id = "particle-canvas";
document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

let particles = [];
let width, height;

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = Array.from({ length: 45 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.35 + 0.1,
        opacity: Math.random() * 0.5 + 0.2
    }));
}

function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
        p.y -= p.speed;

        if (p.y < 0) {
            p.y = height;
            p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(0, 245, 160, ${p.opacity})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00F5A0";
        ctx.fill();
    });

    requestAnimationFrame(animateParticles);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

if (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !window.matchMedia("(max-width: 768px)").matches
) {
    animateParticles();
}
// CINEMATIC SCROLL PROGRESS

const progressBar = document.createElement("div");
progressBar.id = "scroll-progress";
document.body.appendChild(progressBar);

function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";
}

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();
// ACTIVE NAVIGATION ON SCROLL

const pageSections = document.querySelectorAll(
    "main section[id]"
);

const navigationLinks = document.querySelectorAll(
    "nav ul li a"
);

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navigationLinks.forEach(link => {
                link.classList.remove("active");

                if (link.getAttribute("href") === `#${entry.target.id}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}, {
    threshold: 0.35
});

pageSections.forEach(section => {
    sectionObserver.observe(section);
});
// NEON CURSOR GLOW

const cursorGlow = document.createElement("div");
cursorGlow.id = "cursor-glow";
document.body.appendChild(cursorGlow);

window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
});

if (window.matchMedia("(pointer: coarse)").matches) {
    cursorGlow.remove();
}
// NEON AI DOT CURSOR

const neonCursor = document.createElement("div");
neonCursor.id = "neon-cursor";
document.body.appendChild(neonCursor);

window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    neonCursor.style.left = event.clientX + "px";
    neonCursor.style.top = event.clientY + "px";
});

document.querySelectorAll("a, button").forEach(element => {
    element.addEventListener("mouseenter", () => {
        neonCursor.classList.add("hovering");
    });

    element.addEventListener("mouseleave", () => {
        neonCursor.classList.remove("hovering");
    });
});

if (window.matchMedia("(pointer: coarse)").matches) {
    neonCursor.remove();
}
// BACK TO TOP BUTTON

const backToTop = document.createElement("button");

backToTop.id = "back-to-top";
backToTop.innerHTML = "↑";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// CINEMATIC PRELOADER WITH LIVE PERCENTAGE

window.addEventListener("load", () => {

    // CINEMATIC PRELOADER FIX

const preloader = document.querySelector("#preloader");
const percentage = document.querySelector("#loading-percent");
const fill = document.querySelector(".loader-fill");
const typingElement = document.querySelector("#welcome-typing");

if (preloader && percentage && fill) {

    const duration = 2800;
    const startTime = performance.now();

    const welcomeText = "WELCOME TO MY DIGITAL UNIVERSE";
    let typingIndex = 0;

    function typeWelcome() {
        if (!typingElement || typingIndex >= welcomeText.length) return;

        typingElement.textContent += welcomeText.charAt(typingIndex);
        typingIndex++;

        setTimeout(typeWelcome, 75);
    }

    setTimeout(typeWelcome, 300);

    function animateLoading(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration, 1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(easedProgress * 100);

        percentage.textContent = value + "%";
        fill.style.width = value + "%";

        preloader.style.setProperty("--glow", easedProgress);

        if (progress < 1) {
            requestAnimationFrame(animateLoading);
        } else {

            percentage.textContent = "100%";

            setTimeout(() => {
                preloader.classList.add("hide");
                document.body.classList.add("intro-complete");

                setTimeout(() => preloader.remove(), 1400);
            }, 450);
        }
    }

    requestAnimationFrame(animateLoading);
}});
// CERTIFICATE PDF OPENING
document.querySelectorAll(".certificate-card").forEach(card => {

    card.addEventListener("click", () => {

        const pdfPath = card.getAttribute("data-pdf");

        if (pdfPath) {
            window.open(encodeURI(pdfPath), "_blank");
        }

    });

});

// CINEMATIC SCROLL REVEAL

const cinematicRevealElements = document.querySelectorAll(
    "section, .about-card, .skill-card, .project-card, .certificate-card, .timeline-content"
);

const cinematicObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
            cinematicObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

cinematicRevealElements.forEach(element => {
    element.classList.add("reveal-element");
    cinematicObserver.observe(element);
});

// PREMIUM 3D CARD INTERACTION

const tiltCards = document.querySelectorAll(
    ".project-card, .skill-card, .certificate-card, .about-card"
);

tiltCards.forEach(card => {

    card.addEventListener("pointermove", event => {

        if (event.pointerType !== "mouse") return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((centerY - y) / centerY) * 4;
        const rotateY = ((x - centerX) / centerX) * 4;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });

    card.addEventListener("pointerleave", () => {

        card.style.transform = "";

    });

});

// CINEMATIC SECTION LIGHTING

const glowSections = document.querySelectorAll("main section");

const glowObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            glowSections.forEach(section => {
                section.classList.remove("section-glowing");
            });

            entry.target.classList.add("section-glowing");
        }

    });

}, {
    threshold: 0.3
});

glowSections.forEach(section => {
    glowObserver.observe(section);
});


// NAVBAR SCROLL EFFECT

const navbar = document.querySelector("nav");

function updateNavbar() {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateNavbar);
updateNavbar();

// BACK TO TOP CIRCULAR PROGRESS

function updateBackToTopProgress() {

    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? (window.scrollY / scrollHeight) * 100
        : 0;

    backToTop.style.background = `
        conic-gradient(
            from 0deg,
            #00F5A0 ${progress}%,
            rgba(255,255,255,0.08) ${progress}%
        )
    `;

    backToTop.style.border = "none";
    backToTop.style.padding = "2px";
}

window.addEventListener("scroll", updateBackToTopProgress);
updateBackToTopProgress();

// ABOUT CARD INTERACTIVE SPOTLIGHT

const aboutCards = document.querySelectorAll(".about-card");

aboutCards.forEach(card => {

    card.addEventListener("pointermove", event => {

        if (event.pointerType !== "mouse") return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

    });

});
