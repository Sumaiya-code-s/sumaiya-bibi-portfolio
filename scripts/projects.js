const projectsContainer = document.querySelector(".projects-list");

const projectList = [
    {
        id: 1,
        title: "React Native Auth App",
        image: "assests/sign-login.png",
        description:
            "A cross-platform Sign Up and Login mobile application featuring form validation and duplicate email alerts, tested on an Android Emulator.",
        tech: ["React Native", "JavaScript", "useState"],
        github: "https://github.com/Sumaiya-code-s/login-and-signup-page-",
    },
    {
        id: 2,
        title: "Student Profile Webpage",
        image: "assests/web-page.png",
        description:
            "A static responsive profile page built with the CSS box model, linear gradients, hover scale transforms, and keyframe animations.",
        tech: ["HTML", "CSS"],
        github: "https://github.com/Sumaiya-code-s/web_activity",
    },
    {
        id: 3,
        title: "Music System (DSA Project)",
        image: "assests/music.png",
        description:
            "Led a team to build a music management system powered by core data structures, coordinating tasks and resolving coding issues on schedule.",
        tech: ["C++", "Data Structures"],
        github: "https://github.com/Sumaiya-code-s/music-playlist-system-DSA",
    },
    {
        id: 4,
        title: "Real-Time Chat Box",
        image: "assests/chat-box.png",
        description:
            "A working chat application built to understand real-time client-server messaging and continuous connection flow.",
        tech: ["JavaScript", "Socket.io", "Node.js"],
        github: null,
    },
    {
        id: 5,
        title: "Telephone Directory",
        image: "assests/tel.png",
        description:
            "Built a console-based Student Telephone Directory in C++ using OOP concepts (classes and inheritance). It allows users to insert, update, delete, search by ID or name, and list up to 100 student records through a menu-driven interface.",
        tech: ["C++", "OOP", "Arrays", "Logic Validation"],
        github: "https://github.com/Sumaiya-code-s/telephone-Directory",
    },
    {
        id: 6,
        title: "Portfolio",
        image: "assests/portfolio.png",
        description:
            "Responsive personal portfolio built with HTML, CSS variables, and JavaScript, featuring dynamic tab switching, a real-time chat box, downloadable resume and learning journal assets, and GitHub-linked project cards.",
        tech: ["HTML", "CSS", "JS", "Logic Validation"],
        github: "https://github.com/Sumaiya-code-s/sumaiya-bibi-portfolio",

    },
    {
        id:7,
        title:"Sudoku Game",
        image:"assests/game.png",
        description:"A classic 9×9 Sudoku game designed to strengthen logical problem-solving and grid-based state management. Features instant conflict detection for rows, columns, and sub-grids, along with a neat, responsive interface for seamless play.",
        tech:["C++","logic Validation"],
        github:"null",
    },
];

function renderProjects() {
    if (!projectsContainer) return;

    projectsContainer.innerHTML = projectList
        .map(
            (project) => `
            <article class="project-card" data-id="${project.id}" tabindex="0" aria-expanded="false">
                <div class="project-thumb">
                    <img src="${project.image}" alt="${project.title}" loading="lazy" />
                </div>
                <div class="project-head">
                    <h3>${project.title}</h3>
                    <span class="toggle-hint">Tap for details</span>
                </div>
                <div class="project-details">
                    <div class="project-details-inner">
                        <p>${project.description}</p>
                        <div class="project-tech">
                            ${project.tech.map((t) => `<span>${t}</span>`).join("")}
                        </div>
                        ${
                            project.github
                                ? `<div class="project-links">
                                       <a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
                                   </div>`
                                : ""
                        }
                    </div>
                </div>
            </article>
            `
        )
        .join("");
}

function bindProjectCardEvents() {
    if (!projectsContainer) return;

    projectsContainer.addEventListener("click", (e) => {
        // GitHub link click par card toggle na ho
        if (e.target.closest(".project-links a")) return;

        const card = e.target.closest(".project-card");
        if (!card) return;

        const isOpen = card.classList.toggle("open");
        card.setAttribute("aria-expanded", String(isOpen));
        const hint = card.querySelector(".toggle-hint");
        if (hint) hint.textContent = isOpen ? "Hide details" : "Tap for details";
    });

    projectsContainer.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const card = e.target.closest(".project-card");
        if (!card) return;

        e.preventDefault();
        const isOpen = card.classList.toggle("open");
        card.setAttribute("aria-expanded", String(isOpen));
        const hint = card.querySelector(".toggle-hint");
        if (hint) hint.textContent = isOpen ? "Hide details" : "Tap for details";
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
    bindProjectCardEvents();
});
