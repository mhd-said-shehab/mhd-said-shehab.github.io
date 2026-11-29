/* ==========================================================
   MOHAMMED SHEHAB | PROFESSIONAL PORTFOLIO
   Learn. Build. Solve.

   Portfolio Data Loader
   ----------------------------------------------------------
   01. Data Configuration
   02. Utility Functions
   03. Project Component Creation
   04. Project Rendering
   05. Asynchronous Data Loading
   06. Initialization
========================================================== */

"use strict";


/* ==========================================================
   01. DATA CONFIGURATION
========================================================== */

const portfolioDataConfig = {
    projectsPath: "data/projects.json"
};


/* ==========================================================
   02. UTILITY FUNCTIONS
========================================================== */

/**
 * Create an HTML element with an optional class and text.
 *
 * Using textContent prevents JSON values from being
 * interpreted as executable HTML.
 */

function createPortfolioElement(tagName, className = "", text = "") {

    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    if (text !== "") {
        element.textContent = text;
    }

    return element;
}


/**
 * Validate an optional external URL.
 * Only HTTP and HTTPS links are accepted.
 */

function getSafeExternalUrl(value) {

    if (typeof value !== "string" || !value.trim()) {
        return null;
    }

    try {

        const url = new URL(value);

        if (url.protocol === "https:" ||
            url.protocol === "http:") {

            return url.href;
        }

    } catch {

        return null;
    }

    return null;
}


/**
 * Validate a project's required data.
 */

function isValidProject(project) {

    return (
        project !== null &&
        typeof project === "object" &&
        typeof project.id === "string" &&
        project.id.trim() !== "" &&
        typeof project.title === "string" &&
        project.title.trim() !== "" &&
        typeof project.description === "string" &&
        Array.isArray(project.technologies) &&
        Array.isArray(project.features)
    );
}


/* ==========================================================
   03. PROJECT COMPONENT CREATION
========================================================== */


/* Project category and type */

function createProjectMetadata(project, index) {

    const metadata = createPortfolioElement(
        "div",
        "project-metadata"
    );

    const number = String(index + 1).padStart(2, "0");

    const category = createPortfolioElement(
        "span",
        "project-category",
        `${number} / ${project.category || "Programming"}`
    );

    const type = createPortfolioElement(
        "span",
        "project-type",
        project.type || "Project"
    );

    metadata.append(category, type);

    return metadata;
}


/* Technology labels */

function createProjectTechnologies(technologies) {

    const list = createPortfolioElement(
        "ul",
        "project-technologies"
    );

    technologies.forEach(technology => {

        if (typeof technology !== "string") {
            return;
        }

        const item = createPortfolioElement(
            "li",
            "project-technology",
            technology
        );

        list.appendChild(item);
    });

    return list;
}


/* Project feature list */

function createProjectFeatures(features) {

    const wrapper = createPortfolioElement(
        "div",
        "project-features"
    );

    const heading = createPortfolioElement(
        "h4",
        "project-features-heading",
        "Key Features"
    );

    const list = createPortfolioElement(
        "ul",
        "project-feature-list"
    );

    features.forEach(feature => {

        if (typeof feature !== "string") {
            return;
        }

        const item = createPortfolioElement(
            "li",
            "project-feature",
            feature
        );

        list.appendChild(item);
    });

    wrapper.append(heading, list);

    return wrapper;
}


/* Project status */

function createProjectStatus(status) {

    const wrapper = createPortfolioElement(
        "div",
        "project-status"
    );

    const indicator = createPortfolioElement(
        "span",
        "project-status-dot"
    );

    indicator.setAttribute("aria-hidden", "true");

    const label = createPortfolioElement(
        "span",
        "project-status-label",
        status || "Status not specified"
    );

    wrapper.append(indicator, label);

    return wrapper;
}


/* Repository and demonstration links */

function createProjectActions(project) {

    const actions = createPortfolioElement(
        "div",
        "project-actions"
    );

    const repositoryUrl = getSafeExternalUrl(
        project.repositoryUrl
    );

    const demoUrl = getSafeExternalUrl(
        project.demoUrl
    );

    if (repositoryUrl) {

        const repositoryLink = createPortfolioElement(
            "a",
            "btn btn-outline",
            "View Source Code"
        );

        repositoryLink.href = repositoryUrl;
        repositoryLink.target = "_blank";
        repositoryLink.rel = "noopener noreferrer";

        actions.appendChild(repositoryLink);
    }

    if (demoUrl) {

        const demoLink = createPortfolioElement(
            "a",
            "btn btn-primary",
            "Live Demo"
        );

        demoLink.href = demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";

        actions.appendChild(demoLink);
    }

    return actions;
}


/* Project screenshot placeholder */

function createProjectPlaceholder(project) {

    const placeholder = createPortfolioElement(
        "div",
        "project-placeholder"
    );

    const symbol = createPortfolioElement(
        "span",
        "project-placeholder-symbol",
        "</>"
    );

    symbol.setAttribute("aria-hidden", "true");

    const title = createPortfolioElement(
        "p",
        "project-placeholder-title",
        project.title
    );

    const message = createPortfolioElement(
        "p",
        "project-placeholder-message",
        "Screenshot pending"
    );

    placeholder.append(symbol, title, message);

    return placeholder;
}


/* Project screenshot or temporary placeholder */

function createProjectVisual(project) {

    const visual = createPortfolioElement(
        "div",
        "project-visual"
    );

    if (typeof project.image === "string" &&
        project.image.trim()) {

        const image = createPortfolioElement(
            "img",
            "project-image"
        );

        image.src = project.image;
        image.alt = project.imageAlt || project.title;
        image.loading = "lazy";
        image.decoding = "async";

        // Display a fallback if the screenshot cannot load.
        image.addEventListener("error", () => {

            visual.replaceChildren(
                createProjectPlaceholder(project)
            );

        }, { once: true });

        visual.appendChild(image);

    } else {

        visual.appendChild(
            createProjectPlaceholder(project)
        );
    }

    return visual;
}


/* Complete project article */

function createProjectArticle(project, index) {

    const article = createPortfolioElement(
        "article",
        "project-showcase"
    );

    article.id = `project-${project.id}`;

    // Alternate the visual layout on larger screens.
    if (index % 2 !== 0) {
        article.classList.add("project-reversed");
    }

    const content = createPortfolioElement(
        "div",
        "project-content"
    );

    const metadata = createProjectMetadata(
        project,
        index
    );

    const title = createPortfolioElement(
        "h3",
        "project-title",
        project.title
    );

    title.id = `project-title-${project.id}`;

    article.setAttribute(
        "aria-labelledby",
        title.id
    );

    const description = createPortfolioElement(
        "p",
        "project-description",
        project.description
    );

    const technologies = createProjectTechnologies(
        project.technologies
    );

    const features = createProjectFeatures(
        project.features
    );

    const status = createProjectStatus(
        project.status
    );

    const actions = createProjectActions(project);

    const visual = createProjectVisual(project);

    content.append(
        metadata,
        title,
        description,
        technologies,
        features,
        status
    );

    // Do not display an empty action container.
    if (actions.children.length > 0) {
        content.appendChild(actions);
    }

    article.append(content, visual);

    return article;
}


/* ==========================================================
   04. PROJECT RENDERING
========================================================== */

function renderFeaturedProjects(projects, container) {

    const featuredProjects = projects.filter(project => {

        return (
            isValidProject(project) &&
            project.featured === true
        );
    });

    container.replaceChildren();

    if (featuredProjects.length === 0) {

        const message = createPortfolioElement(
            "p",
            "projects-empty",
            "Featured projects will be added here."
        );

        container.appendChild(message);

        return 0;
    }

    const fragment = document.createDocumentFragment();

    featuredProjects.forEach((project, index) => {

        const article = createProjectArticle(
            project,
            index
        );

        fragment.appendChild(article);
    });

    container.appendChild(fragment);

    return featuredProjects.length;
}


/* ==========================================================
   05. ASYNCHRONOUS DATA LOADING
========================================================== */

async function loadFeaturedProjects() {

    const container = document.getElementById(
        "projects-list"
    );

    const statusMessage = document.getElementById(
        "projects-status"
    );

    // Stop safely if the project section is not present.
    if (!container) {
        return;
    }

    container.setAttribute("aria-busy", "true");

    if (statusMessage) {

        statusMessage.hidden = false;
        statusMessage.textContent = "Loading projects...";
    }

    try {

        // JSON files must be served through HTTP or HTTPS.
        if (window.location.protocol === "file:") {

            throw new Error(
                "Use a local HTTP server to load portfolio JSON data."
            );
        }

        const response = await fetch(
            portfolioDataConfig.projectsPath
        );

        if (!response.ok) {

            throw new Error(
                `Project request failed: ${response.status}`
            );
        }

        const data = await response.json();

        if (!data || !Array.isArray(data.projects)) {

            throw new Error(
                "Invalid project data structure."
            );
        }

        renderFeaturedProjects(
            data.projects,
            container
        );

        if (statusMessage) {

            statusMessage.textContent = "";
            statusMessage.hidden = true;
        }

    } catch (error) {

        console.error(
            "Unable to load portfolio projects:",
            error
        );

        container.replaceChildren();

        const message = createPortfolioElement(
            "p",
            "projects-error",
            "Projects are temporarily unavailable. Please visit my GitHub profile."
        );

        const link = createPortfolioElement(
            "a",
            "btn btn-outline",
            "Visit GitHub"
        );

        link.href = "https://github.com/mhd-said-shehab";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        container.append(message, link);

        if (statusMessage) {

            statusMessage.textContent = "";
            statusMessage.hidden = true;
        }

    } finally {

        container.setAttribute("aria-busy", "false");
    }
}


/* ==========================================================
   06. INITIALIZATION
========================================================== */

function initializePortfolioData() {

    loadFeaturedProjects();
}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializePortfolioData,
        { once: true }
    );

} else {

    initializePortfolioData();
}


/* ==========================================================
   END OF DATA LOADER
========================================================== */