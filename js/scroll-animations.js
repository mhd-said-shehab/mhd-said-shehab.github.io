/* ==========================================================
   MOHAMMED SHEHAB | PROFESSIONAL PORTFOLIO
   Learn. Build. Solve.

   Scroll Animation System
   ----------------------------------------------------------
   01. Animation Configuration
   02. Animation Registration
   03. About Me Animations
   04. Featured Project Animations
   05. Dynamic Project Content Detection
   06. Technical Skills Animations
   07. Education & Experience Animations
   08. Certificate Animations
   09. Initialization
========================================================== */

"use strict";

(function () {

    /* ======================================================
       01. ANIMATION CONFIGURATION
    ====================================================== */

    const animationConfig = {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
        staggerDelay: 90
    };

    const registeredElements = new WeakSet();

    let revealObserver = null;

    /* ======================================================
       02. ANIMATION REGISTRATION
    ====================================================== */

    /**
     * Register an element for scroll-triggered animation.
     *
     * Each element is registered only once.
     */

    function registerReveal(
        element,
        direction = "up",
        delay = 0
    ) {

        if (
            !element ||
            !revealObserver ||
            registeredElements.has(element)
        ) {
            return;
        }

        registeredElements.add(element);

        element.dataset.revealDirection = direction;

        element.style.setProperty(
            "--reveal-delay",
            `${delay}ms`
        );

        revealObserver.observe(element);

        element.classList.add("scroll-reveal");
    }

    /**
     * Register multiple elements with staggered timing.
     */

    function registerGroup(
        selector,
        direction = "up",
        stagger = animationConfig.staggerDelay
    ) {

        const elements = document.querySelectorAll(
            selector
        );

        elements.forEach((element, index) => {

            const delay = Math.min(
                index * stagger,
                360
            );

            registerReveal(element, direction, delay);
        });
    }

    /**
     * Reveal an element and stop observing it.
     */

    function revealElement(element) {

        element.classList.add("is-revealed");

        revealObserver.unobserve(element);
    }

    /**
     * Handle elements entering the viewport.
     */

    function handleIntersections(entries) {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {
                return;
            }

            revealElement(entry.target);
        });
    }

    /* ======================================================
       03. ABOUT ME ANIMATIONS
    ====================================================== */

    function registerAboutAnimations() {

        // Professional introduction:
        // reveal from the right.

        registerGroup(
            ".about-content > :not(.about-stats)",
            "right",
            65
        );

        // Academic achievements:
        // reveal with a subtle upward movement.

        registerGroup(".about-stats .stat-item", "up", 120);

        // Technical focus heading.

        registerReveal(
            document.querySelector(".focus-heading"),
            "up"
        );

        // Technical focus entries:
        // reveal from the left with staggered timing.

        registerGroup(".focus-timeline .focus-item", "left", 110);

        // Animate the vertical timeline independently.

        const timeline = document.querySelector(
            ".focus-timeline"
        );

        if (
            timeline &&
            !registeredElements.has(timeline)
        ) {

            registeredElements.add(timeline);

            revealObserver.observe(timeline);

            timeline.classList.add(
                "scroll-timeline"
            );
        }
    }

    /* ======================================================
       04. FEATURED PROJECT ANIMATIONS
    ====================================================== */

    function registerProjectAnimations() {

        const projects = document.querySelectorAll(
            ".project-showcase"
        );

        projects.forEach(project => {

            const content = project.querySelector(
                ".project-content"
            );

            const visual = project.querySelector(
                ".project-visual"
            );

            const isReversed = project.classList.contains(
                "project-reversed"
            );

            // Match animation direction to the
            // project's alternating desktop layout.

            const contentDirection = isReversed
                ? "right"
                : "left";

            const visualDirection = isReversed
                ? "left"
                : "right";

            registerReveal(content, contentDirection, 0);

            registerReveal(visual, visualDirection, 140);
        });
    }

    /* ======================================================
       05. DYNAMIC PROJECT CONTENT DETECTION
    ====================================================== */

    /**
     * Projects are generated asynchronously from JSON.
     *
     * MutationObserver detects when the data loader
     * inserts the generated project articles.
     */

    function observeDynamicProjects() {

        const projectsContainer = document.getElementById(
            "projects-list"
        );

        if (!projectsContainer) {
            return;
        }

        // Register any projects that already exist.

        registerProjectAnimations();

        // Leave dynamically added content visible if
        // MutationObserver is unavailable.

        if (!("MutationObserver" in window)) {
            return;
        }

        const projectObserver = new MutationObserver(
            mutations => {

                const hasNewContent = mutations.some(
                    mutation =>
                        mutation.addedNodes.length > 0
                );

                if (hasNewContent) {

                    registerProjectAnimations();
                }
            }
        );

        projectObserver.observe(
            projectsContainer,
            {
                childList: true,
                subtree: true
            }
        );
    }

    /* ======================================================
       06. TECHNICAL SKILLS ANIMATIONS
    ====================================================== */

    /* ------------------------------------------------------
       06.1. Skill Card Registration
    ------------------------------------------------------ */

    function registerSkillsAnimations() {

        // Technical skill cards.

        registerGroup("#skills-content .skill-card", "up", 90);

        // Currently Learning introduction.

        registerReveal(
            document.querySelector(
                "#skills-content .learning-header"
            ),
            "up",
            0
        );

        // Individual learning groups.

        registerGroup("#skills-content .learning-card", "up", 100);
    }

    /* ------------------------------------------------------
       06.2. Dynamic Skills Content Detection
    ------------------------------------------------------ */

    function observeDynamicSkills() {

        const skillsContainer = document.getElementById(
            "skills-content"
        );

        if (!skillsContainer) {
            return;
        }

        // Register skills that already exist.

        registerSkillsAnimations();

        // Progressive enhancement for older browsers.

        if (!("MutationObserver" in window)) {
            return;
        }

        const skillsObserver = new MutationObserver(
            mutations => {

                const hasNewContent = mutations.some(
                    mutation =>
                        mutation.addedNodes.length > 0
                );

                if (hasNewContent) {

                    registerSkillsAnimations();
                }
            }
        );

        skillsObserver.observe(
            skillsContainer,
            {
                childList: true,
                subtree: true
            }
        );
    }

    /* ======================================================
       07. EDUCATION & EXPERIENCE ANIMATIONS
    ====================================================== */

    /* ------------------------------------------------------
       07.1. Journey Animation Registration
    ------------------------------------------------------ */

    /**
     * Register education and professional experience
     * timeline entries generated from journey.json.
     */

    function registerJourneyAnimations() {

        // Education and Experience column headings.

        registerGroup("#journey-content .journey-column-header", "up", 100);

        // Education timeline entries.

        const educationEntries = document.querySelectorAll(
            "#journey-content .journey-education .journey-item"
        );

        educationEntries.forEach((entry, index) => {

            const isPlanned = entry.classList.contains(
                "journey-item-planned"
            );

            // Planned education uses a subtle fade.
            // Current and completed education reveal
            // from the left.

            const direction = isPlanned
                ? "fade"
                : "left";

            const delay = Math.min(
                index * 120,
                360
            );

            registerReveal(entry, direction, delay);
        });

        // Professional Experience timeline entries:
        // reveal from the right.

        registerGroup("#journey-content .journey-experience .journey-item", "right", 120);
    }

    /* ------------------------------------------------------
       07.2. Dynamic Journey Content Detection
    ------------------------------------------------------ */

    /**
     * Observe the Journey container because its content
     * is loaded asynchronously by data-loader.js.
     */

    function observeDynamicJourney() {

        const journeyContainer = document.getElementById(
            "journey-content"
        );

        if (!journeyContainer) {
            return;
        }

        // Register any existing timeline entries.

        registerJourneyAnimations();

        // Keep dynamically added content visible
        // if MutationObserver is unavailable.

        if (!("MutationObserver" in window)) {
            return;
        }

        // Detect newly inserted Journey content.

        const journeyObserver = new MutationObserver(
            mutations => {

                const hasNewContent = mutations.some(
                    mutation =>
                        mutation.addedNodes.length > 0
                );

                if (hasNewContent) {

                    registerJourneyAnimations();
                }
            }
        );

        journeyObserver.observe(
            journeyContainer,
            {
                childList: true,
                subtree: true
            }
        );
    }

    /* ======================================================
       08. CERTIFICATE ANIMATIONS
    ====================================================== */

    /* ------------------------------------------------------
       08.1. Certificate Animation Registration
    ------------------------------------------------------ */

    function registerCertificateAnimations() {

        registerGroup("#certificates-content .certificate-card", "up", 100);

        registerReveal(
            document.querySelector(
                "#certificates-content .certificates-footer"
            ),
            "up",
            100
        );
    }

    /* ------------------------------------------------------
       08.2. Dynamic Certificate Content Detection
    ------------------------------------------------------ */

    function observeDynamicCertificates() {

        const certificatesContainer = document.getElementById(
            "certificates-content"
        );

        if (!certificatesContainer) {
            return;
        }

        // Register existing cards before watching for new content.

        registerCertificateAnimations();

        if (!("MutationObserver" in window)) {
            return;
        }

        const certificatesObserver = new MutationObserver(
            mutations => {
                const hasNewContent = mutations.some(
                    mutation => mutation.addedNodes.length > 0
                );

                if (hasNewContent) {
                    registerCertificateAnimations();
                }
            }
        );

        certificatesObserver.observe(
            certificatesContainer,
            {
                childList: true,
                subtree: true
            }
        );
    }

    /* ======================================================
       09. INITIALIZATION
    ====================================================== */

    function initializeScrollAnimations() {

        // Progressive enhancement:
        // content remains visible when unsupported.

        if (!("IntersectionObserver" in window)) {
            return;
        }

        // Respect the visitor's accessibility preference.

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (prefersReducedMotion.matches) {
            return;
        }

        // Create the shared scroll animation observer.

        revealObserver = new IntersectionObserver(
            handleIntersections,
            {
                threshold: animationConfig.threshold,
                rootMargin: animationConfig.rootMargin
            }
        );

        // About Me section.

        registerAboutAnimations();

        // Shared section headings.

        registerGroup(".section-heading", "up", 0);

        // Featured Projects section.

        observeDynamicProjects();

        registerReveal(
            document.querySelector(".projects-footer"),
            "up"
        );

        // Technical Skills section.

        observeDynamicSkills();

        // Education & Experience section.

        observeDynamicJourney();

        // Certificates & Professional Development section.

        observeDynamicCertificates();

        // Contact section.

        registerGroup(".contact-section .container > *", "up", 100);

        // Keep keyboard-focused content visible.

        document.addEventListener("focusin", event => {

            const element = event.target.closest(
                ".scroll-reveal"
            );

            if (element) {

                revealElement(element);
            }
        });
    }

    // Initialize after the HTML document is available.

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeScrollAnimations,
            { once: true }
        );

    } else {

        initializeScrollAnimations();
    }

})();

/* ==========================================================
   END OF SCROLL ANIMATION SYSTEM
========================================================== */