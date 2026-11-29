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
   09. Education & Experience Components
   10. Journey Rendering
   11. Asynchronous Journey Data Loading
   12. Certificate Components
   13. Certificate Rendering
   14. Asynchronous Certificate Data Loading
   15. Initialization
========================================================== */

"use strict";


/* ==========================================================
   01. DATA CONFIGURATION
========================================================== */

const portfolioDataConfig = {
    projectsPath: "data/projects.json",
    skillsPath: "data/skills.json",
    journeyPath: "data/journey.json",
    certificatesPath: "data/certificates.json"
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
        "div", "project-metadata"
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
        "ul", "project-technologies"
    );

    technologies.forEach(technology => {

        if (typeof technology !== "string") {
            return;
        }

        const item = createPortfolioElement(
            "li", "project-technology", technology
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
        "div", "project-features"
    );

    const heading = createPortfolioElement(
        "h4", "project-features-heading", "Key Features"
    );

    const list = createPortfolioElement(
        "ul", "project-feature-list"
    );

    features.forEach(feature => {

        if (typeof feature !== "string") {
            return;
        }

        const item = createPortfolioElement(
            "li", "project-feature", feature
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
        "div", "project-status"
    );

    const indicator = createPortfolioElement(
        "span", "project-status-dot"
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
        "div", "project-actions"
    );

    const repositoryUrl = getSafeExternalUrl(
        project.repositoryUrl
    );

    const demoUrl = getSafeExternalUrl(
        project.demoUrl
    );

    if (repositoryUrl) {

        const repositoryLink = createPortfolioElement(
            "a", "btn btn-outline", "View Source Code"
        );

        repositoryLink.href = repositoryUrl;
        repositoryLink.target = "_blank";
        repositoryLink.rel = "noopener noreferrer";

        actions.appendChild(repositoryLink);
    }

    if (demoUrl) {

        const demoLink = createPortfolioElement(
            "a", "btn btn-primary", "Live Demo"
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
        "div", "project-placeholder"
    );

    const symbol = createPortfolioElement(
        "span", "project-placeholder-symbol", "</>"
    );

    symbol.setAttribute("aria-hidden", "true");

    const title = createPortfolioElement(
        "p", "project-placeholder-title", project.title
    );

    const message = createPortfolioElement(
        "p", "project-placeholder-message", "Screenshot pending"
    );

    placeholder.append(symbol, title, message);

    return placeholder;
}


/* ----------------------------------------------------------
   03.7. Project Visual
---------------------------------------------------------- */

function createProjectVisual(project) {

    const visual = createPortfolioElement(
        "div", "project-visual"
    );

    if (
        typeof project.image === "string" &&
        project.image.trim()
    ) {

        const image = createPortfolioElement(
            "img", "project-image"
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
        "article", "project-showcase"
    );

    article.id = `project-${project.id}`;

    // Alternate the visual layout on larger screens.

    if (index % 2 !== 0) {
        article.classList.add("project-reversed");
    }

    const content = createPortfolioElement(
        "div", "project-content"
    );

    const metadata = createProjectMetadata(project, index);

    const title = createPortfolioElement(
        "h3", "project-title", project.title
    );

    title.id = `project-title-${project.id}`;

    article.setAttribute("aria-labelledby", title.id);

    const description = createPortfolioElement(
        "p", "project-description", project.description
    );

    const technologies = createProjectTechnologies(
        project.technologies
    );

    const features = createProjectFeatures(
        project.features
    );

    const status = createProjectStatus(project.status);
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

        const article = createProjectArticle(project, index);

        fragment.appendChild(article);
    });

    container.appendChild(fragment);

    return featuredProjects.length;
}


/* ==========================================================
   05. ASYNCHRONOUS PROJECT DATA LOADING
========================================================== */

async function loadFeaturedProjects() {

    const container = document.getElementById("projects-list");
    const statusMessage = document.getElementById("projects-status");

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

        renderFeaturedProjects(data.projects, container);

        if (statusMessage) {

            statusMessage.textContent = "";
            statusMessage.hidden = true;
        }

    } catch (error) {

        console.error(
            "Unable to load portfolio projects:", error
        );

        container.replaceChildren();

        const message = createPortfolioElement(
            "p",
            "projects-error",
            "Projects are temporarily unavailable. Please visit my GitHub profile."
        );

        const link = createPortfolioElement(
            "a", "btn btn-outline", "Visit GitHub"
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
   06. TECHNICAL SKILLS COMPONENTS
========================================================== */


/* ----------------------------------------------------------
   06.1. Custom SVG Icon Library
---------------------------------------------------------- */

const portfolioSkillIcons = new Map([

    // Education and experience icons.

    ["graduation-cap", [
        "m2 10 10-5 10 5-10 5-10-5Z",
        "M6 12v5c4 3 8 3 12 0v-5",
        "M22 10v7"
    ]],

    ["briefcase", [
        "M3 7h18v14H3z",
        "M8 7V3h8v4",
        "M3 13h18",
        "M10 12h4v3h-4z"
    ]],

    ["users", [
        "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
        "M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
        "M22 21v-2a4 4 0 0 0-3-4",
        "M16 3a4 4 0 0 1 0 8"
    ]],

    ["award", [
        "M18 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z",
        "m8 13-2 9 6-3 6 3-2-9"
    ]],

    // Technical skills icons.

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
        svgNamespace, "svg"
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
            svgNamespace, "path"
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
        "ul", "skill-tags"
    );

    skills.forEach(skill => {

        const item = createPortfolioElement(
            "li", "skill-tag", skill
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
        "article", "skill-card"
    );

    const icon = createPortfolioElement(
        "div", "skill-icon"
    );

    icon.appendChild(
        createSkillIcon(category.icon)
    );

    const title = createPortfolioElement(
        "h3", "skill-title", category.title
    );

    card.append(icon, title);

    if (
        typeof category.description === "string" &&
        category.description.trim()
    ) {

        const description = createPortfolioElement(
            "p", "skill-description", category.description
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
        "article", "learning-card"
    );

    const header = createPortfolioElement(
        "div", "learning-card-header"
    );

    const icon = createPortfolioElement(
        "div", "learning-icon"
    );

    icon.appendChild(
        createSkillIcon(group.icon)
    );

    const title = createPortfolioElement(
        "h4", "learning-card-title", group.title
    );

    header.append(icon, title);

    const skills = createSkillTags(group.skills);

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
        "section", "learning-section"
    );

    section.setAttribute(
        "aria-labelledby", "learning-title"
    );

    const header = createPortfolioElement(
        "div", "learning-header"
    );

    const icon = createPortfolioElement(
        "div", "learning-header-icon"
    );

    icon.appendChild(
        createSkillIcon("book-open")
    );

    const heading = createPortfolioElement(
        "div", "learning-heading"
    );

    const title = createPortfolioElement(
        "h3", "learning-title"
    );

    title.id = "learning-title";

    title.textContent =
        typeof learningData.title === "string"
            ? learningData.title
            : "Currently Learning";

    const accent = createPortfolioElement(
        "span", "learning-title-accent", "."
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
        "div", "learning-grid"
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
            "div", "skills-grid"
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

    const container = document.getElementById("skills-content");
    const statusMessage = document.getElementById("skills-status");

    if (!container) {
        return;
    }

    container.setAttribute("aria-busy", "true");

    if (statusMessage) {

        statusMessage.hidden = false;
        statusMessage.textContent = "Loading technical skills...";
    }

    try {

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

        renderTechnicalSkills(data, container);

        if (statusMessage) {

            statusMessage.textContent = "";
            statusMessage.hidden = true;
        }

    } catch (error) {

        console.error(
            "Unable to load technical skills:", error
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

        container.setAttribute("aria-busy", "false");
    }
}


/* ==========================================================
   09. EDUCATION & EXPERIENCE COMPONENTS
========================================================== */


/* ----------------------------------------------------------
   09.1. Journey Data Validation
---------------------------------------------------------- */

function isValidJourneyEntry(entry, type) {

    if (!entry || typeof entry !== "object") {
        return false;
    }

    const validStatuses = [
        "planned",
        "current",
        "completed"
    ];

    const hasRequiredFields =
        typeof entry.id === "string" &&
        entry.id.trim() !== "" &&
        typeof entry.period === "string" &&
        typeof entry.description === "string" &&
        validStatuses.includes(entry.status);

    if (!hasRequiredFields) {
        return false;
    }

    if (type === "education") {

        return (
            typeof entry.institution === "string" &&
            typeof entry.qualification === "string"
        );
    }

    return (
        typeof entry.organization === "string" &&
        typeof entry.role === "string"
    );
}


/* ----------------------------------------------------------
   09.2. Journey Status
---------------------------------------------------------- */

function createJourneyStatus(entry) {

    const status = createPortfolioElement(
        "span",
        `journey-status journey-status-${entry.status}`
    );

    const indicator = createPortfolioElement(
        "span", "journey-status-dot"
    );

    indicator.setAttribute("aria-hidden", "true");

    const label = createPortfolioElement(
        "span",
        "journey-status-label",
        entry.statusLabel || entry.status
    );

    status.append(indicator, label);

    return status;
}


/* ----------------------------------------------------------
   09.3. Journey Detail Lists
---------------------------------------------------------- */

function createJourneyDetails(title, items) {

    if (!Array.isArray(items)) {
        return null;
    }

    const validItems = items.filter(item =>
        typeof item === "string" &&
        item.trim() !== ""
    );

    if (validItems.length === 0) {
        return null;
    }

    const wrapper = createPortfolioElement(
        "div", "journey-details"
    );

    const heading = createPortfolioElement(
        "h5", "journey-details-heading", title
    );

    const list = createPortfolioElement(
        "ul", "journey-details-list"
    );

    validItems.forEach(item => {

        list.appendChild(
            createPortfolioElement(
                "li", "journey-details-item", item
            )
        );
    });

    wrapper.append(heading, list);

    return wrapper;
}


/* ----------------------------------------------------------
   09.4. Academic Achievements
---------------------------------------------------------- */

function createAcademicAchievements(achievements) {

    if (!Array.isArray(achievements)) {
        return null;
    }

    const validAchievements = achievements.filter(
        achievement =>
            achievement &&
            typeof achievement.title === "string" &&
            typeof achievement.grade === "string"
    );

    if (validAchievements.length === 0) {
        return null;
    }

    const wrapper = createPortfolioElement(
        "div", "academic-achievements"
    );

    const header = createPortfolioElement(
        "div", "academic-achievements-header"
    );

    const icon = createPortfolioElement(
        "div", "academic-achievements-icon"
    );

    icon.appendChild(
        createSkillIcon("award")
    );

    const heading = createPortfolioElement(
        "h5",
        "academic-achievements-title",
        "Academic Highlights"
    );

    header.append(icon, heading);

    // Automatically count courses with perfect grades.

    const perfectGrades = validAchievements.filter(
        achievement => achievement.grade === "100%"
    ).length;

    const summary = createPortfolioElement(
        "p",
        "academic-achievements-summary",
        perfectGrades > 0
            ? `Achieved 100% in ${perfectGrades} ${
                perfectGrades === 1 ? "course" : "courses"
            }.`
            : "Selected academic achievements."
    );

    const list = createPortfolioElement(
        "ul", "academic-achievements-list"
    );

    validAchievements.forEach(achievement => {

        const item = createPortfolioElement(
            "li", "academic-achievement"
        );

        const course = createPortfolioElement(
            "span", "academic-course", achievement.title
        );

        const grade = createPortfolioElement(
            "span", "academic-grade", achievement.grade
        );

        item.append(course, grade);

        list.appendChild(item);
    });

    wrapper.append(header, summary, list);

    return wrapper;
}


/* ----------------------------------------------------------
   09.5. Journey Technology and Skill Tags
---------------------------------------------------------- */

function createJourneyTags(title, skills) {

    if (!Array.isArray(skills)) {
        return null;
    }

    const validSkills = skills.filter(skill =>
        typeof skill === "string" &&
        skill.trim() !== ""
    );

    if (validSkills.length === 0) {
        return null;
    }

    const wrapper = createPortfolioElement(
        "div", "journey-tags"
    );

    const heading = createPortfolioElement(
        "h5", "journey-details-heading", title
    );

    wrapper.append(
        heading,
        createSkillTags(validSkills)
    );

    return wrapper;
}


/* ----------------------------------------------------------
   09.6. Complete Journey Card
---------------------------------------------------------- */

function createJourneyCard(entry, type) {

    const isEducation = type === "education";

    const item = createPortfolioElement(
        "li",
        `journey-item journey-item-${entry.status}`
    );

    const marker = createPortfolioElement(
        "div", "journey-marker"
    );

    marker.setAttribute("aria-hidden", "true");

    marker.appendChild(
        createSkillIcon(
            entry.icon ||
            (isEducation ? "graduation-cap" : "briefcase")
        )
    );

    const card = createPortfolioElement(
        "article",
        `journey-card journey-card-${entry.status}`
    );

    card.id = `journey-${entry.id}`;

    const metadata = createPortfolioElement(
        "div", "journey-metadata"
    );

    const period = createPortfolioElement(
        "span", "journey-period", entry.period
    );

    metadata.append(
        period,
        createJourneyStatus(entry)
    );

    const title = createPortfolioElement(
        "h4",
        "journey-card-title",
        isEducation ? entry.institution : entry.role
    );

    title.id = `journey-title-${entry.id}`;

    card.setAttribute("aria-labelledby", title.id);

    const subtitle = createPortfolioElement(
        "p",
        "journey-card-subtitle",
        isEducation ? entry.qualification : entry.organization
    );

    card.append(metadata, title, subtitle);

    // Display the location when available.

    if (
        typeof entry.location === "string" &&
        entry.location.trim()
    ) {

        const location = createPortfolioElement(
            "p", "journey-location", entry.location
        );

        card.appendChild(location);
    }

    // Employment, technical experience or volunteering.

    if (
        !isEducation &&
        typeof entry.type === "string" &&
        entry.type.trim()
    ) {

        const experienceType = createPortfolioElement(
            "span", "journey-experience-type", entry.type
        );

        card.appendChild(experienceType);
    }

    const description = createPortfolioElement(
        "p", "journey-description", entry.description
    );

    card.appendChild(description);

    // Education-specific information.

    if (isEducation) {

        const achievements = createAcademicAchievements(
            entry.achievements
        );

        const highlights = createJourneyTags(
            "Areas of Study", entry.highlights
        );

        if (achievements) {
            card.appendChild(achievements);
        }

        if (highlights) {
            card.appendChild(highlights);
        }

    } else {

        // Experience-specific information.

        const responsibilities = createJourneyDetails(
            "Key Responsibilities", entry.responsibilities
        );

        const skills = createJourneyTags(
            "Skills Developed", entry.skills
        );

        if (responsibilities) {
            card.appendChild(responsibilities);
        }

        if (skills) {
            card.appendChild(skills);
        }
    }

    item.append(marker, card);

    return item;
}


/* ----------------------------------------------------------
   09.7. Journey Timeline Column
---------------------------------------------------------- */

function createJourneyColumn(entries, type) {

    const isEducation = type === "education";

    const column = createPortfolioElement(
        "section",
        `journey-column journey-${type}`
    );

    const header = createPortfolioElement(
        "div", "journey-column-header"
    );

    const icon = createPortfolioElement(
        "div", "journey-column-icon"
    );

    icon.appendChild(
        createSkillIcon(
            isEducation ? "graduation-cap" : "briefcase"
        )
    );

    const title = createPortfolioElement(
        "h3",
        "journey-column-title",
        isEducation ? "Education" : "Professional Experience"
    );

    title.id = `journey-column-title-${type}`;

    column.setAttribute("aria-labelledby", title.id);

    header.append(icon, title);

    const timeline = createPortfolioElement(
        "ol", "journey-timeline"
    );

    const validEntries = entries.filter(entry =>
        isValidJourneyEntry(entry, type)
    );

    validEntries.forEach(entry => {

        timeline.appendChild(
            createJourneyCard(entry, type)
        );
    });

    column.appendChild(header);

    if (validEntries.length > 0) {

        column.appendChild(timeline);

    } else {

        column.appendChild(
            createPortfolioElement(
                "p",
                "journey-empty",
                "Additional information will be added here."
            )
        );
    }

    return column;
}


/* ==========================================================
   10. JOURNEY RENDERING
========================================================== */

function renderJourney(data, container) {

    const grid = createPortfolioElement(
        "div", "journey-grid"
    );

    const educationColumn = createJourneyColumn(
        data.education, "education"
    );

    const experienceColumn = createJourneyColumn(
        data.experience, "experience"
    );

    grid.append(educationColumn, experienceColumn);

    container.replaceChildren(grid);
}


/* ==========================================================
   11. ASYNCHRONOUS JOURNEY DATA LOADING
========================================================== */

async function loadJourney() {

    const container = document.getElementById("journey-content");
    const statusMessage = document.getElementById("journey-status");

    if (!container) {
        return;
    }

    container.setAttribute("aria-busy", "true");

    if (statusMessage) {

        statusMessage.hidden = false;
        statusMessage.textContent =
            "Loading education and experience...";
    }

    try {

        if (window.location.protocol === "file:") {

            throw new Error(
                "Use a local HTTP server to load journey data."
            );
        }

        const response = await fetch(
            portfolioDataConfig.journeyPath
        );

        if (!response.ok) {

            throw new Error(
                `Journey request failed: ${response.status}`
            );
        }

        const data = await response.json();

        if (
            !data ||
            !Array.isArray(data.education) ||
            !Array.isArray(data.experience)
        ) {

            throw new Error(
                "Invalid education and experience data."
            );
        }

        renderJourney(data, container);

    } catch (error) {

        console.error(
            "Unable to load education and experience:", error
        );

        const message = createPortfolioElement(
            "p",
            "journey-error",
            "Education and experience are temporarily unavailable."
        );

        container.replaceChildren(message);

    } finally {

        if (statusMessage) {

            statusMessage.textContent = "";
            statusMessage.hidden = true;
        }

        container.setAttribute("aria-busy", "false");
    }
}


/* ==========================================================
   12. CERTIFICATE COMPONENTS
========================================================== */


/* ----------------------------------------------------------
   12.1. Certificate Data Validation
---------------------------------------------------------- */

function isValidCertificate(certificate) {

    return (
        certificate !== null &&
        typeof certificate === "object" &&
        typeof certificate.id === "string" &&
        certificate.id.trim() !== "" &&
        typeof certificate.title === "string" &&
        certificate.title.trim() !== "" &&
        typeof certificate.issuer === "string" &&
        typeof certificate.completionDate === "string" &&
        Array.isArray(certificate.skills)
    );
}


/* ----------------------------------------------------------
   12.2. Certificate Date Formatting
---------------------------------------------------------- */

function formatCertificateDate(value) {

    const date = new Date(`${value}T00:00:00Z`);

    if (Number.isNaN(date.getTime())) {
        return "Completion date unavailable";
    }

    return new Intl.DateTimeFormat("en-CA", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC"
    }).format(date);
}


/* ----------------------------------------------------------
   12.3. Certificate Header
---------------------------------------------------------- */

function createCertificateHeader(certificate) {

    const header = createPortfolioElement(
        "div", "certificate-card-header"
    );

    const icon = createPortfolioElement(
        "div", "certificate-icon"
    );

    icon.appendChild(
        createSkillIcon(certificate.icon || "award")
    );

    const category = createPortfolioElement(
        "span",
        "certificate-category",
        certificate.categoryLabel ||
        "Professional Development"
    );

    header.append(icon, category);

    return header;
}


/* ----------------------------------------------------------
   12.4. Certificate Completion Date
---------------------------------------------------------- */

function createCertificateDate(certificate) {

    const wrapper = createPortfolioElement(
        "div", "certificate-date"
    );

    const label = createPortfolioElement(
        "span", "certificate-date-label", "Completed"
    );

    const date = createPortfolioElement(
        "time",
        "certificate-date-value",
        formatCertificateDate(certificate.completionDate)
    );

    date.dateTime = certificate.completionDate;

    wrapper.append(label, date);

    return wrapper;
}


/* ----------------------------------------------------------
   12.5. Certificate Skills
---------------------------------------------------------- */

function createCertificateSkills(certificate) {

    const validSkills = certificate.skills.filter(
        skill =>
            typeof skill === "string" &&
            skill.trim() !== ""
    );

    if (validSkills.length === 0) {
        return null;
    }

    const wrapper = createPortfolioElement(
        "div", "certificate-skills"
    );

    const heading = createPortfolioElement(
        "h4", "certificate-skills-heading", "Related Skills"
    );

    wrapper.append(
        heading,
        createSkillTags(validSkills)
    );

    return wrapper;
}


/* ----------------------------------------------------------
   12.6. Certificate Credential Links
---------------------------------------------------------- */

function createCertificateActions(certificate) {

    const actions = createPortfolioElement(
        "div", "certificate-actions"
    );

    const credentialUrl = getSafeExternalUrl(
        certificate.credentialUrl
    );

    // Display a credential link only when available.

    if (credentialUrl) {

        const link = createPortfolioElement(
            "a",
            "btn btn-outline certificate-link",
            "View Certificate"
        );

        link.href = credentialUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.setAttribute(
            "aria-label",
            `View certificate: ${certificate.title}`
        );

        actions.appendChild(link);

    } else {

        // Do not create broken or misleading links.

        const message = createPortfolioElement(
            "span",
            "certificate-link-pending",
            "Credential link pending"
        );

        actions.appendChild(message);
    }

    return actions;
}


/* ----------------------------------------------------------
   12.7. Complete Certificate Card
---------------------------------------------------------- */

function createCertificateCard(certificate) {

    const category =
        certificate.category === "technical"
            ? "technical"
            : "professional";

    const card = createPortfolioElement(
        "article",
        `certificate-card certificate-card-${category}`
    );

    card.id = `certificate-${certificate.id}`;

    const header = createCertificateHeader(certificate);

    const issuer = createPortfolioElement(
        "p", "certificate-issuer", certificate.issuer
    );

    const title = createPortfolioElement(
        "h3", "certificate-title", certificate.title
    );

    title.id = `certificate-title-${certificate.id}`;

    card.setAttribute("aria-labelledby", title.id);

    const completionDate = createCertificateDate(
        certificate
    );

    card.append(
        header,
        issuer,
        title,
        completionDate
    );

    // Certificate description.

    if (
        typeof certificate.description === "string" &&
        certificate.description.trim()
    ) {

        const description = createPortfolioElement(
            "p",
            "certificate-description",
            certificate.description
        );

        card.appendChild(description);
    }

    // Related skills.

    const skills = createCertificateSkills(certificate);

    if (skills) {
        card.appendChild(skills);
    }

    // Credential actions.

    card.appendChild(
        createCertificateActions(certificate)
    );

    return card;
}


/* ==========================================================
   13. CERTIFICATE RENDERING
========================================================== */

function renderCertificates(data, container) {

    const certificates = data.certificates.filter(
        certificate =>
            isValidCertificate(certificate) &&
            certificate.featured === true
    );

    if (certificates.length === 0) {

        const message = createPortfolioElement(
            "p",
            "certificates-empty",
            "Certificates will be added here."
        );

        container.replaceChildren(message);

        return;
    }

    // Create the responsive certificate grid.

    const grid = createPortfolioElement(
        "div", "certificates-grid"
    );

    certificates.forEach(certificate => {

        grid.appendChild(
            createCertificateCard(certificate)
        );
    });

    container.replaceChildren(grid);

    // Add a link to the complete certificate collection.

    const repositoryUrl = getSafeExternalUrl(
        data.repositoryUrl
    );

    if (repositoryUrl) {

        const footer = createPortfolioElement(
            "div", "certificates-footer"
        );

        const description = createPortfolioElement(
            "p",
            "certificates-footer-description",
            "My certificate collection continues to grow as I develop new technical and professional skills."
        );

        const link = createPortfolioElement(
            "a", "btn btn-outline", "Explore All Certificates"
        );

        link.href = repositoryUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        footer.append(description, link);

        container.appendChild(footer);
    }
}


/* ==========================================================
   14. ASYNCHRONOUS CERTIFICATE DATA LOADING
========================================================== */

async function loadCertificates() {

    const container = document.getElementById(
        "certificates-content"
    );

    const statusMessage = document.getElementById(
        "certificates-status"
    );

    // Stop safely if the HTML section does not exist.

    if (!container) {
        return;
    }

    container.setAttribute("aria-busy", "true");

    if (statusMessage) {

        statusMessage.hidden = false;
        statusMessage.textContent = "Loading certificates...";
    }

    try {

        if (window.location.protocol === "file:") {

            throw new Error(
                "Use a local HTTP server to load certificate data."
            );
        }

        const response = await fetch(
            portfolioDataConfig.certificatesPath
        );

        if (!response.ok) {

            throw new Error(
                `Certificate request failed: ${response.status}`
            );
        }

        const data = await response.json();

        if (
            !data ||
            !Array.isArray(data.certificates)
        ) {

            throw new Error(
                "Invalid certificate data structure."
            );
        }

        renderCertificates(data, container);

    } catch (error) {

        console.error(
            "Unable to load certificates:", error
        );

        const message = createPortfolioElement(
            "p",
            "certificates-error",
            "Certificates are temporarily unavailable. Please visit my GitHub certificate collection."
        );

        const link = createPortfolioElement(
            "a",
            "btn btn-outline",
            "View Certificate Collection"
        );

        link.href =
            "https://github.com/mhd-said-shehab/certificates";

        link.target = "_blank";
        link.rel = "noopener noreferrer";

        container.replaceChildren(message, link);

    } finally {

        if (statusMessage) {

            statusMessage.textContent = "";
            statusMessage.hidden = true;
        }

        container.setAttribute("aria-busy", "false");
    }
}


/* ==========================================================
   15. INITIALIZATION
========================================================== */

function initializePortfolioData() {

    // Load featured programming projects.

    loadFeaturedProjects();


    // Load technical skills and current learning.

    loadTechnicalSkills();


    // Load education and professional experience.

    loadJourney();


    // Load certificates and professional development.

    loadCertificates();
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