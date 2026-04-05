// --- Register GSAP Plugins ---
gsap.registerPlugin(ScrollTrigger);

// --- Initial Load State ---
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// --- Lenis Smooth Scroll Setup ---
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// --- Navbar Scroll Effect ---
ScrollTrigger.create({
    start: "top -50",
    onEnter: () => document.body.classList.add('navbar-scrolled'),
    onLeaveBack: () => document.body.classList.remove('navbar-scrolled'),
});

// ══════════════════════════════════════════════════
// NEW HERO SECTION ANIMATIONS (MIGRATED)
// ══════════════════════════════════════════════════

// 1. Intro Overlay Scroll Transition
const introTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#scrollSpacer",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
    }
});

// Fade out content, then scale/hide overlay
introTl.to("#introContent", { opacity: 0, y: -50, ease: "power2.in", duration: 0.5 }, 0);
introTl.to("#introOverlay", {
    scale: 0.8,
    borderRadius: "40px",
    opacity: 0,
    ease: "power2.inOut",
    duration: 1
}, 0.2);

// 2. Main Hero Entry Animation (Sync with Scroll)
gsap.set("#home", { y: "30vh", opacity: 0 });
gsap.timeline({
    scrollTrigger: {
        trigger: "#scrollSpacer",
        start: "25% top",
        end: "bottom top",
        scrub: 1.2,
    }
}).to("#home", { y: "0vh", opacity: 1, ease: "power3.out" });

// 3. Staggered Content Reveal
const heroElements = ["#heroEyebrow", "#heroHeading", "#heroSub", "#heroTags", "#heroCTA"];
gsap.set(heroElements, { opacity: 0, x: -30 });

const textRevealTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#scrollSpacer",
        start: "50% top",
        end: "90% top",
        scrub: 1,
    }
});

textRevealTl.to(heroElements, {
    opacity: 1,
    x: 0,
    stagger: 0.1,
    ease: "power2.out",
}, 0);

// Reveal Title Lines & Underline
gsap.set(".hero-line-inner", { y: "110%" });
const lineRevealTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#scrollSpacer",
        start: "45% top",
        end: "85% top",
        scrub: 1,
    }
});

lineRevealTl.to(".hero-line-inner", {
    y: "0%",
    stagger: 0.15,
    ease: "power3.out",
    onComplete: () => {
        document.body.classList.add('underlines-on');
        document.getElementById('heroEyebrow').classList.add('visible');
    }
}, 0);

// 4. Right Pane Image Reveal
gsap.set("#heroImgFrame", { opacity: 0, scale: 0.9, y: 40 });
gsap.timeline({
    scrollTrigger: {
        trigger: "#scrollSpacer",
        start: "40% top",
        end: "bottom top",
        scrub: 1.5,
    }
}).to("#heroImgFrame", { opacity: 1, scale: 1, y: 0, ease: "power3.out" }, 0);


// 6. Mouse Parallax & Custom Cursor
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const heroImg = document.getElementById('heroImg');
const heroImgFrame = document.getElementById('heroImgFrame');
const depthLayers = document.querySelectorAll('.parallax-layer[data-depth]');

document.addEventListener('mousemove', (e) => {
    const { clientX: x, clientY: y } = e;

    // Cursor Follow
    gsap.to(cursorDot, { x: x - 6, y: y - 6, duration: 0.1 });
    gsap.to(cursorRing, { x: x - 21, y: y - 21, duration: 0.4, ease: "power2.out" });

    // Hero Parallax (only if hero is visible)
    const relX = (x / window.innerWidth - 0.5) * 2;
    const relY = (y / window.innerHeight - 0.5) * 2;

    if (heroImg) {
        gsap.to(heroImg, { x: relX * 20, y: relY * 15, duration: 1.5, ease: "power2.out" });
    }
    if (heroImgFrame) {
        gsap.to(heroImgFrame, {
            rotateY: relX * 3,
            rotateX: -relY * 2,
            duration: 1.2,
            ease: "power2.out",
            transformPerspective: 1000
        });
    }

    depthLayers.forEach(layer => {
        const depth = parseFloat(layer.dataset.depth) || 0.02;
        gsap.to(layer, {
            x: relX * depth * window.innerWidth * 0.4,
            y: relY * depth * window.innerHeight * 0.4,
            duration: 1.6,
            ease: "power2.out",
            overwrite: 'auto'
        });
    });
});

// Cursor Interactions
document.querySelectorAll('a, button, .card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('expanded');
        gsap.to(cursorRing, { scale: 1.5, opacity: 0.5, duration: 0.3 });
    });
    el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('expanded');
        gsap.to(cursorRing, { scale: 1, opacity: 0.3, duration: 0.3 });
    });
});

if (heroImgFrame) {
    heroImgFrame.addEventListener('mouseenter', () => cursorDot.classList.add('pill'));
    heroImgFrame.addEventListener('mouseleave', () => cursorDot.classList.remove('pill'));
}

// Idle drift for hero image
gsap.to("#heroImg", { y: -15, repeat: -1, yoyo: true, duration: 5, ease: "sine.inOut" });

// --- Process Data & Dynamic Generation ---
const processSteps = [
    {
        title: 'Requirement',
        sub: 'Discovery',
        desc: "We start with a focused call — I listen more than I talk. I want to understand your goals, your users, and any constraints before I touch anything. You'll get a written brief back within 24 hours.",
        tags: ['Discovery call', 'Written brief', 'Scope doc']
    },
    {
        title: 'Getting ready',
        sub: 'Planning',
        desc: "I set up the project structure, tools, and timeline before coding begins. You get a shared workspace so you can follow progress at any point — no chasing updates.",
        tags: ['Timeline', 'Shared workspace', 'Git setup']
    },
    {
        title: 'Static design',
        sub: 'Mockups',
        desc: "Clean, high-fidelity mockups in Figma — desktop and mobile. We review together before any code is written. Changes here are free; changes in code cost time.",
        tags: ['Figma', 'Responsive', 'Client review']
    },
    {
        title: 'Build website',
        sub: 'Development',
        desc: "Pixel-perfect build from the approved designs. Semantic, clean markup — no bloated frameworks unless the project needs them. Fast, accessible, and maintainable.",
        tags: ['HTML', 'CSS', 'Accessible']
    },
    {
        title: 'Animation',
        sub: 'Motion',
        desc: "Purposeful motion — scroll reveals, hover states, and transitions that make the site feel crafted, not assembled. Nothing added just because it looks cool.",
        tags: ['GSAP', 'CSS motion', 'Micro-interactions']
    },
    {
        title: 'Deploy',
        sub: 'Launch',
        desc: "I handle DNS, hosting, SSL, and a full performance audit. The site doesn't go live until it scores well on Lighthouse — speed and accessibility included.",
        tags: ['Vercel', 'DNS', 'Lighthouse']
    },
    {
        title: 'Handover',
        sub: 'Delivery',
        desc: "Full documentation, a walkthrough video, and CMS training if needed. You own every file. I stay available for 2 weeks post-launch for any questions.",
        tags: ['Source files', 'Docs', '2-week support']
    }
];

const navContainer = document.getElementById('stepNav');
const stepsContainer = document.getElementById('stepsRight');
const progFill = document.getElementById('progFill');
const progLabel = document.getElementById('progLabel');

const navItems = [];
const stepSections = [];

// ══════════════════════════════════════════════════
// PROCESS SECTION ANIMATIONS
// ══════════════════════════════════════════════════

// 1. Process Hero Overlay Animation
const processHeroTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".process-hero-fullscreen",
        start: "top bottom",
        end: "top top",
        scrub: true,
    }
});

processHeroTl.from(".process-hero-bg", {
    scale: 1.4,
    y: "20%",
    ease: "none"
});

gsap.from(".process-hero-content > *", {
    y: 60,
    opacity: 0,
    stagger: 0.1,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".process-hero-fullscreen",
        start: "top 60%",
    }
});

// 2. Section Stacking Effect (Process sliding over Hero)
ScrollTrigger.create({
    trigger: "#process",
    start: "top bottom",
    end: "top top",
    scrub: true,
    onUpdate: (self) => {
        // Optional: subtle scale or blur on the main hero as process comes up
        const progress = self.progress;
        gsap.set("#home", { 
            scale: 1 - (progress * 0.05),
            filter: `blur(${progress * 10}px)`,
            opacity: 1 - progress
        });
    }
});

if (navContainer && stepsContainer) {
    processSteps.forEach((s, i) => {
        // Create Navigation Item
        const item = document.createElement('div');
        item.className = 'nav-item';
        item.innerHTML = `
            <span class="nav-num">${String(i + 1).padStart(2, '0')}</span>
            <span class="nav-title mono-font">${s.title}</span>
            <span class="nav-check">✓</span>
        `;
        item.addEventListener('click', () => {
            lenis.scrollTo(stepSections[i], { offset: -20, duration: 1.5 });
        });
        navContainer.appendChild(item);
        navItems.push(item);

        // Create Section
        const sec = document.createElement('section');
        sec.className = 'step-section';
        sec.dataset.index = i;
        sec.id = `step-${i + 1}`;
        sec.innerHTML = `
            <div class="sec-eyebrow">
                <span class="sec-num">${String(i + 1).padStart(2, '0')}</span>
                <div class="sec-line"></div>
                <span class="sec-sub">${s.sub}</span>
            </div>
            <h2 class="sec-title">${s.title}</h2>
            <p class="sec-desc">${s.desc}</p>
            <div class="sec-tags">
                ${s.tags.map(t => `<span class="sec-tag">${t}</span>`).join('')}
            </div>
        `;
        stepsContainer.appendChild(sec);
        stepSections.push(sec);
    });

    const setActive = (i) => {
        navItems.forEach((el, idx) => {
            el.classList.toggle('active', idx === i);
            el.classList.toggle('passed', idx < i);
        });
        const pct = Math.round(((i + 1) / processSteps.length) * 100);
        if (progFill) progFill.style.width = pct + '%';
        if (progLabel) progLabel.textContent = pct + '%';
    };

    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActive(Number(entry.target.dataset.index));
            }
        });
    }, { threshold: 0.5, rootMargin: "-20% 0px -20% 0px" });

    stepSections.forEach(sec => processObserver.observe(sec));
    setActive(0);
}

// --- Footer Parallax ---
if (document.querySelector('.footer-bg')) {
    gsap.from(".footer-bg", {
        y: "-20%",
        scrollTrigger: {
            trigger: ".site-footer",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
}

// --- FAQ Accordion Logic ---
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
                gsap.to(otherItem.querySelector('.faq-answer'), {
                    maxHeight: 0,
                    duration: 0.5,
                    ease: "power3.inOut"
                });
            }
        });

        // Toggle current item
        item.classList.toggle('active');
        gsap.to(answer, {
            maxHeight: isActive ? 0 : answer.scrollHeight,
            duration: 0.5,
            ease: "power3.inOut"
        });
    });
});

// --- Menu Controls ---
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('open');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
}
