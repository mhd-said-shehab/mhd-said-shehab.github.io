/* ==========================================================
   MOHAMMED SHEHAB | PROFESSIONAL PORTFOLIO
   Learn. Build. Solve.

   Main JavaScript
   ----------------------------------------------------------
   01. Mobile Navigation
   02. Dynamic Copyright Year
   03. Application Initialization
========================================================== */

"use strict";


/* ==========================================================
   01. MOBILE NAVIGATION
========================================================== */

function initializeMobileNavigation() {

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.getElementById("nav-links");

    // Ensure the required HTML elements exist.
    if (!menuToggle || !navLinks) {
        return;
    }

    const mobileBreakpoint = window.matchMedia("(max-width: 768px)");

    /**
     * Update the menu's visual and accessibility states.
     */
    function setMenuState(isOpen) {

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.classList.toggle("is-active", isOpen);
        navLinks.classList.toggle("is-open", isOpen);

        // Keep desktop navigation visible at all times.
        navLinks.hidden = mobileBreakpoint.matches && !isOpen;
    }


    /**
     * Synchronize navigation when the viewport changes.
     */
    function synchronizeNavigation() {

        const isMobile = mobileBreakpoint.matches;
        const activeElement = document.activeElement;

        menuToggle.hidden = !isMobile;
        setMenuState(false);

        // Preserve keyboard focus when changing layouts.
        if (isMobile && navLinks.contains(activeElement)) {
            menuToggle.focus();
        }

        if (!isMobile && activeElement === menuToggle) {
            navLinks.querySelector("a")?.focus();
        }
    }


    /* Toggle the mobile navigation menu. */

    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        setMenuState(!isOpen);
    });


    /* Close the menu when a navigation link is selected. */

    navLinks.addEventListener("click", (event) => {

        const selectedLink = event.target.closest("a");

        if (selectedLink && mobileBreakpoint.matches) {

            menuToggle.focus();
            setMenuState(false);
        }
    });


    /* Close the menu when clicking outside the navigation. */

    document.addEventListener("click", (event) => {

        if (!mobileBreakpoint.matches) {
            return;
        }

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        const clickedInside =
            menuToggle.contains(event.target) ||
            navLinks.contains(event.target);

        if (isOpen && !clickedInside) {

            if (navLinks.contains(document.activeElement)) {
                menuToggle.focus();
            }

            setMenuState(false);
        }
    });


    /* Support the Escape key for keyboard users. */

    document.addEventListener("keydown", (event) => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (event.key === "Escape" && isOpen) {

            setMenuState(false);
            menuToggle.focus();
        }
    });


    /* Respond to changes in screen size. */

    mobileBreakpoint.addEventListener(
        "change",
        synchronizeNavigation
    );


    /* Establish the initial navigation state. */

    synchronizeNavigation();
}


/* ==========================================================
   02. DYNAMIC COPYRIGHT YEAR
========================================================== */

function initializeCopyrightYear() {

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}


/* ==========================================================
   03. APPLICATION INITIALIZATION
========================================================== */

function initializePortfolio() {

    initializeMobileNavigation();
    initializeCopyrightYear();
}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializePortfolio,
        { once: true }
    );

} else {

    initializePortfolio();
}