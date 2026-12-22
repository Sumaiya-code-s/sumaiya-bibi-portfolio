const projectsContainer = document.querySelector(".projects-list");

const projectList = [
    {
        id: 1,
        title: "React Native Auth App",
        description:
            "A cross-platform Sign Up and Login mobile application featuring form validation and duplicate email alerts, tested on an Android Emulator.",
        tech: ["React Native", "JavaScript", "useState"],
        github: "https://github.com/Sumaiya-code-s/login-and-signup-page-",
    },
    {
        id: 2,
        title: "Student Profile Webpage",
        description:
            "A static responsive profile page built with the CSS box model, linear gradients, hover scale transforms, and keyframe animations.",
        tech: ["HTML", "CSS"],
        github: "https://github.com/Sumaiya-code-s/web_activity",
    },
    {
        id: 3,
        title: "Music System (DSA Project)",
        description:
            "Led a team to build a music management system powered by core data structures, coordinating tasks and resolving coding issues on schedule.",
        tech: ["C++", "Data Structures"],
        github: "https://github.com/Sumaiya-code-s/music-playlist-system-DSA",
    },
    {
        id: 4,
        title: "Real-Time Chat Box",
        description:
            "A working chat application built to understand real-time client-server messaging and continuous connection flow.",
        tech: ["JavaScript", "Socket.io", "Node.js"],
        github: null,
    },
    {
        id: 5,
        title: "Telephone Directory",
        description:
            "Built a console-based Student Telephone Directory in C++ using OOP concepts (classes and inheritance). It allows users to insert, update, delete, search by ID or name, and list up to 100 student records through a menu-driven interface.",
        tech: ["C++,OOP,Arrays", "Logic Validation"],
        github: "//github.com/Sumaiya-code-s/telephone-Directory",

    },{
        id: 6,
        title: "Portfolio",
        description:
            "Responsive personal portfolio built with HTML, CSS variables, and JavaScript, featuring dynamic tab switching, a real-time chat box, downloadable resume and learning journal assets, and GitHub-linked project cards.",
        tech: [" HTML, CSS and JS", "Logic Validation"],
        github: "https://github.com/Sumaiya-code-s/sumaiya-bibi-portfolio",
    },
];

function renderProjects() {
    if (!projectsContainer) return;

    projectsContainer.innerHTML = projectList
        .map(
            (project) => `
            <div class="project-card" data-id="${project.id}">
                <div>
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                </div>
                <div>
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
            `
        )
        .join("");
}

document.addEventListener("DOMContentLoaded", renderProjects);
