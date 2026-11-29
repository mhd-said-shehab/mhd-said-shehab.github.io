/* ==========================================================
   MOHAMMED SHEHAB | PROFESSIONAL PORTFOLIO
   Learn. Build. Solve.

   Portfolio Data Loader
   ----------------------------------------------------------
   01. Data Configuration
   02. Utility Functions
   03. Project Component Creation
   04. Project Rendering
   05. Asynchronous Project Data Loading
   06. Technical Skills Components
   07. Technical Skills Rendering
   08. Asynchronous Skills Data Loading
   09. Initialization
========================================================== */

"use strict";


/* ==========================================================
   01. DATA CONFIGURATION
========================================================== */

const portfolioDataConfig = {
    projectsPath: "data/projects.json",
    skillsPath: "data/skills.json"
};


/* ==========================================================
   02. UTILITY FUNCTIONS
========================================================== */

/**
 * Create an HTML element with an optional class and text.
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

        if (
            url.protocol === "https:" ||
            url.protocol === "http:"
        ) {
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


/* ----------------------------------------------------------
   03.1. Project Metadata
---------------------------------------------------------- */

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


/* ----------------------------------------------------------
   03.2. Technology Labels
---------------------------------------------------------- */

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


/* ----------------------------------------------------------
   03.3. Project Features
---------------------------------------------------------- */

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


/* ----------------------------------------------------------
   03.4. Project Status
---------------------------------------------------------- */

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


/* ----------------------------------------------------------
   03.5. Repository and Demonstration Links
---------------------------------------------------------- */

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


/* ----------------------------------------------------------
   03.6. Project Screenshot Placeholder
---------------------------------------------------------- */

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


/* ----------------------------------------------------------
   03.7. Project Visual
---------------------------------------------------------- */

function createProjectVisual(project) {

    const visual = createPortfolioElement(
        "div",
        "project-visual"
    );

    if (
        typeof project.image === "string" &&
        project.image.trim()
    ) {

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


/* ----------------------------------------------------------
   03.8. Complete Project Article
---------------------------------------------------------- */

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
   05. ASYNCHRONOUS PROJECT DATA LOADING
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

        container.setAttribute(
            "aria-busy",
            "false"
        );
    }
}


/* ==========================================================
   06. TECHNICAL SKILLS COMPONENTS
========================================================== */


/* ----------------------------------------------------------
   06.1. Custom SVG Icon Library

   Fixed SVG definitions avoid external icon dependencies.
---------------------------------------------------------- */

const portfolioSkillIcons = new Map([

    ["code", [
        "m8 6-6 6 6 6",
        "m16 6 6 6-6 6",
        "m14 3-4 18"
    ]],

    ["globe", [
        "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
        "M2 12h20",
        "M12 2a15 15 0 0 1 0 20",
        "M12 2a15 15 0 0 0 0 20"
    ]],

    ["database", [
        "M21 5c0 1.7-4 3-9 3S3 6.7 3 5s4-3 9-3 9 1.3 9 3Z",
        "M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5",
        "M3 12c0 1.7 4 3 9 3s9-1.3 9-3"
    ]],

    ["network", [
        "M9 2h6v6H9z",
        "M2 16h6v6H2z",
        "M16 16h6v6h-6z",
        "M12 8v4",
        "M5 16v-4h14v4"
    ]],

    ["terminal", [
        "M3 4h18v16H3z",
        "m7 9 4 3-4 3",
        "M13 15h4"
    ]],

    ["workflow", [
        "M3 3h6v6H3z",
        "M15 15h6v6h-6z",
        "M6 9v9h9",
        "m12 15 3 3-3 3"
    ]],

    ["smartphone", [
        "M6 5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z",
        "M10 5h4",
        "M11 19h2"
    ]],

    ["monitor", [
        "M2 3h20v14H2z",
        "M12 17v4",
        "M8 21h8"
    ]],

    ["git-branch", [
        "M6 6v12",
        "M18 6a9 9 0 0 1-9 9H6",
        "M9 4a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
        "M9 20a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
        "M21 4a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    ]],

    ["book-open", [
        "M12 5v16",
        "M12 5C9 2 5 2 2 3v16c3-1 7-1 10 2",
        "M12 5c3-3 7-3 10-2v16c-3-1-7-1-10 2"
    ]]

]);


/* ----------------------------------------------------------
   06.2. SVG Icon Creation
---------------------------------------------------------- */

function createSkillIcon(iconName) {

    const svgNamespace = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(
        svgNamespace,
        "svg"
    );

    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.6");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    const paths =
        portfolioSkillIcons.get(iconName) ||
        portfolioSkillIcons.get("code");

    paths.forEach(pathData => {

        const path = document.createElementNS(
            svgNamespace,
            "path"
        );

        path.setAttribute("d", pathData);

        svg.appendChild(path);
    });

    return svg;
}


/* ----------------------------------------------------------
   06.3. Skills Data Validation
---------------------------------------------------------- */

function isValidSkillCategory(category) {

    return (
        category !== null &&
        typeof category === "object" &&
        typeof category.id === "string" &&
        category.id.trim() !== "" &&
        typeof category.title === "string" &&
        category.title.trim() !== "" &&
        Array.isArray(category.skills) &&
        category.skills.length > 0 &&
        category.skills.every(skill =>
            typeof skill === "string" &&
            skill.trim() !== ""
        )
    );
}


/* ----------------------------------------------------------
   06.4. Technology Labels
---------------------------------------------------------- */

function createSkillTags(skills) {

    const list = createPortfolioElement(
        "ul",
        "skill-tags"
    );

    skills.forEach(skill => {

        const item = createPortfolioElement(
            "li",
            "skill-tag",
            skill
        );

        list.appendChild(item);
    });

    return list;
}


/* ----------------------------------------------------------
   06.5. Technical Skill Cards
---------------------------------------------------------- */

function createSkillCard(category) {

    const card = createPortfolioElement(
        "article",
        "skill-card"
    );

    const icon = createPortfolioElement(
        "div",
        "skill-icon"
    );

    icon.appendChild(
        createSkillIcon(category.icon)
    );

    const title = createPortfolioElement(
        "h3",
        "skill-title",
        category.title
    );

    card.append(icon, title);

    if (
        typeof category.description === "string" &&
        category.description.trim()
    ) {

        const description = createPortfolioElement(
            "p",
            "skill-description",
            category.description
        );

        card.appendChild(description);
    }

    card.appendChild(
        createSkillTags(category.skills)
    );

    return card;
}


/* ----------------------------------------------------------
   06.6. Currently Learning Groups
---------------------------------------------------------- */

function createLearningGroup(group) {

    const card = createPortfolioElement(
        "article",
        "learning-card"
    );

    const header = createPortfolioElement(
        "div",
        "learning-card-header"
    );

    const icon = createPortfolioElement(
        "div",
        "learning-icon"
    );

    icon.appendChild(
        createSkillIcon(group.icon)
    );

    const title = createPortfolioElement(
        "h4",
        "learning-card-title",
        group.title
    );

    header.append(icon, title);

    const skills = createSkillTags(
        group.skills
    );

    card.append(header, skills);

    return card;
}


/* ----------------------------------------------------------
   06.7. Currently Learning Section
---------------------------------------------------------- */

function createCurrentlyLearning(learningData) {

    if (
        !learningData ||
        !Array.isArray(learningData.groups)
    ) {
        return null;
    }

    const validGroups = learningData.groups.filter(
        isValidSkillCategory
    );

    if (validGroups.length === 0) {
        return null;
    }

    const section = createPortfolioElement(
        "section",
        "learning-section"
    );

    section.setAttribute(
        "aria-labelledby",
        "learning-title"
    );

    const header = createPortfolioElement(
        "div",
        "learning-header"
    );

    const icon = createPortfolioElement(
        "div",
        "learning-header-icon"
    );

    icon.appendChild(
        createSkillIcon("book-open")
    );

    const heading = createPortfolioElement(
        "div",
        "learning-heading"
    );

    const title = createPortfolioElement(
        "h3",
        "learning-title"
    );

    title.id = "learning-title";

    title.textContent =
        typeof learningData.title === "string"
            ? learningData.title
            : "Currently Learning";

    const accent = createPortfolioElement(
        "span",
        "learning-title-accent",
        "."
    );

    title.appendChild(accent);

    heading.appendChild(title);

    if (
        typeof learningData.description === "string" &&
        learningData.description.trim()
    ) {

        const description = createPortfolioElement(
            "p",
            "learning-description",
            learningData.description
        );

        heading.appendChild(description);
    }

    header.append(icon, heading);

    const grid = createPortfolioElement(
        "div",
        "learning-grid"
    );

    validGroups.forEach(group => {

        grid.appendChild(
            createLearningGroup(group)
        );
    });

    section.append(header, grid);

    return section;
}


/* ==========================================================
   07. TECHNICAL SKILLS RENDERING
========================================================== */

function renderTechnicalSkills(data, container) {

    const categories = data.categories.filter(
        isValidSkillCategory
    );

    const fragment = document.createDocumentFragment();

    if (categories.length > 0) {

        const grid = createPortfolioElement(
            "div",
            "skills-grid"
        );

        categories.forEach(category => {

            grid.appendChild(
                createSkillCard(category)
            );
        });

        fragment.appendChild(grid);
    }

    const learningSection = createCurrentlyLearning(
        data.currentlyLearning
    );

    if (learningSection) {

        fragment.appendChild(learningSection);
    }

    if (
        categories.length === 0 &&
        !learningSection
    ) {

        const message = createPortfolioElement(
            "p",
            "skills-empty",
            "Technical skills will be added here."
        );

        fragment.appendChild(message);
    }

    container.replaceChildren(fragment);
}


/* ==========================================================
   08. ASYNCHRONOUS SKILLS DATA LOADING
========================================================== */

async function loadTechnicalSkills() {

    const container = document.getElementById(
        "skills-content"
    );

    const statusMessage = document.getElementById(
        "skills-status"
    );

    // Stop safely if the skills section does not exist.

    if (!container) {
        return;
    }

    container.setAttribute("aria-busy", "true");

    if (statusMessage) {

        statusMessage.hidden = false;

        statusMessage.textContent =
            "Loading technical skills...";
    }

    try {

        // JSON files must be served through HTTP or HTTPS.

        if (window.location.protocol === "file:") {

            throw new Error(
                "Use a local HTTP server to load skills data."
            );
        }

        const response = await fetch(
            portfolioDataConfig.skillsPath
        );

        if (!response.ok) {

            throw new Error(
                `Skills request failed: ${response.status}`
            );
        }

        const data = await response.json();

        if (
            !data ||
            !Array.isArray(data.categories)
        ) {

            throw new Error(
                "Invalid technical skills data structure."
            );
        }

        renderTechnicalSkills(
            data,
            container
        );

        if (statusMessage) {

            statusMessage.textContent = "";
            statusMessage.hidden = true;
        }

    } catch (error) {

        console.error(
            "Unable to load technical skills:",
            error
        );

        container.replaceChildren();

        const message = createPortfolioElement(
            "p",
            "skills-error",
            "Technical skills are temporarily unavailable. Please refer to my About Me section."
        );

        container.appendChild(message);

        if (statusMessage) {

            statusMessage.textContent = "";
            statusMessage.hidden = true;
        }

    } finally {

        container.setAttribute(
            "aria-busy",
            "false"
        );
    }
}


/* ==========================================================
   09. INITIALIZATION
========================================================== */

function initializePortfolioData() {

    // Load featured programming projects.

    loadFeaturedProjects();


    // Load technical skills and current learning.

    loadTechnicalSkills();
}


// Initialize after the HTML document is available.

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