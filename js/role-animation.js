/* ==========================================================
   MOHAMMED SHEHAB | PROFESSIONAL PORTFOLIO
   Learn. Build. Solve.

   Professional Role Animation
   ----------------------------------------------------------
   01. Animation Configuration
   02. Typewriter Logic
   03. Animation Controls
   04. Initialization
========================================================== */

"use strict";


function initializeRoleAnimation() {

    const roleText = document.getElementById("role-text");
    const roleControl = document.getElementById("role-control");
    const roleBlock = document.querySelector(".hero-role-block");

    if (!roleText || !roleControl || !roleBlock) {
        return;
    }


    /* ======================================================
       01. ANIMATION CONFIGURATION
    ====================================================== */

    const roles = Array.from(
        roleBlock.querySelectorAll(".role-measure"),
        element => element.textContent.trim()
    );

    if (roles.length < 2) {
        return;
    }

    // Animation timing in milliseconds.
    const settings = {
        typingSpeed: 65,
        deletingSpeed: 35,
        holdDuration: 2200,
        initialDelay: 2500,
        transitionPause: 250
    };

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let isDeleting = true;
    let isRunning = false;
    let timerId = null;


    /* ======================================================
       02. TYPEWRITER LOGIC
    ====================================================== */

    function scheduleNextStep(delay) {
        timerId = window.setTimeout(typewriterStep, delay);
    }


    function typewriterStep() {

        if (!isRunning) {
            return;
        }

        const currentRole = roles[roleIndex];

        if (isDeleting) {

            characterIndex--;

            roleText.textContent = currentRole.slice(
                0,
                characterIndex
            );

            if (characterIndex === 0) {

                // Move to the next professional title.
                roleIndex = (roleIndex + 1) % roles.length;
                isDeleting = false;

                scheduleNextStep(settings.transitionPause);

            } else {

                scheduleNextStep(settings.deletingSpeed);
            }

        } else {

            characterIndex++;

            roleText.textContent = currentRole.slice(
                0,
                characterIndex
            );

            if (characterIndex === currentRole.length) {

                // Finish after returning to the primary title.
                if (roleIndex === 0) {
                    stopAnimation();
                    return;
                }

                isDeleting = true;

                scheduleNextStep(settings.holdDuration);

            } else {

                scheduleNextStep(settings.typingSpeed);
            }
        }
    }


    /* ======================================================
       03. ANIMATION CONTROLS
    ====================================================== */

    function stopAnimation() {

        window.clearTimeout(timerId);

        timerId = null;
        isRunning = false;

        roleIndex = 0;
        characterIndex = roles[0].length;
        isDeleting = true;

        roleText.textContent = roles[0];

        roleBlock.classList.remove("is-typing");

        roleControl.textContent = "Replay animation";
    }


    function startAnimation() {

        if (reducedMotion.matches) {
            return;
        }

        stopAnimation();

        isRunning = true;

        roleBlock.classList.add("is-typing");

        roleControl.textContent = "Stop animation";

        scheduleNextStep(settings.initialDelay);
    }


    // Allow visitors to stop or replay the animation.
    roleControl.addEventListener("click", () => {

        if (isRunning) {
            stopAnimation();
        } else {
            startAnimation();
        }
    });


    // Respect changes to operating system motion preferences.
    reducedMotion.addEventListener("change", () => {

        stopAnimation();

        roleControl.hidden = reducedMotion.matches;
    });


    /* ======================================================
       04. INITIALIZATION
    ====================================================== */

    roleControl.hidden = reducedMotion.matches;

    if (!reducedMotion.matches) {
        startAnimation();
    }
}


/* Initialize when the document is ready. */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeRoleAnimation,
        { once: true }
    );

} else {

    initializeRoleAnimation();
}