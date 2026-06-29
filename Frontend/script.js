if (
    window.location.pathname.includes("admin.html") &&
    localStorage.getItem("isLoggedIn") !== "true"
) {
    window.location.href = "login.html";
}
let editProjectId = null;
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const data = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            subject: document.getElementById("subject").value,
            message: document.getElementById("message").value
        };

        const response = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        alert(result.message);

        contactForm.reset();

    });

}

async function loadProjects() {
    const container = document.getElementById("projects-container");

    if (!container) return;

    try {
        const response = await fetch("http://localhost:5000/api/projects");
        const projects = await response.json();
        console.log(projects);

        container.innerHTML = "";

        projects.forEach(project => {
            container.innerHTML += `
                <div class="project">
                    <h2>${project.title}</h2>
                    <p>${project.description}</p>
                    <p><strong>Technologies:</strong> ${project.technologies.join(", ")}</p>
                    <a href="${project.github}" target="_blank">GitHub</a>
                </div>
                <br>
            `;
        });
    } catch (error) {
        console.error(error);
    }
}
loadProjects();
    async function loadSkills() {

    const container = document.getElementById("skills-container");

    if (!container) return;

    try {
        const response = await fetch("http://localhost:5000/api/skills");
        const skills = await response.json();

        console.log(skills);

        container.innerHTML = "";

        skills.forEach(skill => {
            container.innerHTML += `
                <div class="skill">
                    <h3>${skill.name}</h3>
                    <p><strong>Category:</strong> ${skill.category}</p>

                   <div class="progress">
    <div class="progress-bar"
         style="width:${skill.level}%; background:#4CAF50; color:white; text-align:center;">
        ${skill.level}%
    </div>
</div>
                    <br>
                </div>
            `;
        });

    } catch (error) {
        console.error(error);
    }
}

loadSkills();
const projectForm = document.getElementById("projectForm");

if (projectForm) {

    projectForm.addEventListener("submit", async (e) => {
        console.log("project form submitted");
        e.preventDefault();

        const data = {
            title: document.getElementById("title").value,
            description: document.getElementById("description").value,
            technologies: document.getElementById("technologies").value.split(","),
            github: document.getElementById("github").value,
            image: document.getElementById("image").value
        };

        let url = "http://localhost:5000/api/projects";
let method = "POST";

if (editProjectId) {
    url = `http://localhost:5000/api/projects/${editProjectId}`;
    method = "PUT";
}

const response = await fetch(url, {
    method,
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
});

        const result = await response.json();

        alert(result.message);
        editProjectId = null;

    document.querySelector("#projectForm button").innerText = "Add Project";

     loadAdminProjects();
     loadDashboardCounts();

        projectForm.reset();

    });

}
async function loadAdminProjects() {

    const container = document.getElementById("admin-projects");

    if (!container) return;

    try {

        const response = await fetch("http://localhost:5000/api/projects");
        const projects = await response.json();
        const search = document
    .getElementById("searchProject")
    ?.value.toLowerCase() || "";

const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(search)
);

        container.innerHTML = "";

      filteredProjects.forEach(project => {

    container.innerHTML += `
        <div class="admin-project-card">

            <img src="${project.image}" class="project-image">

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <p><strong>Technologies:</strong> ${project.technologies.join(", ")}</p>

            <a href="${project.github}" target="_blank">GitHub</a>

            <br><br>

            <button onclick="editProject(
                '${project._id}',
                '${project.title}',
                '${project.description}',
                '${project.technologies.join(",")}',
                '${project.github}',
                '${project.image}'
            )">
                Edit
            </button>

            <button onclick="deleteProject('${project._id}')">
                Delete
            </button>

        </div>
        <br>
    `;

});

    } catch (error) {
        console.error(error);
    }
}
    function editProject(id, title, description, technologies, github, image) {

    editProjectId = id;

    document.getElementById("title").value = title;
    document.getElementById("description").value = description;
    document.getElementById("technologies").value = technologies;
    document.getElementById("github").value = github;
    document.getElementById("image").value = image;

    document.querySelector("#projectForm button").innerText = "Update Project";
}
async function deleteProject(id) {
    const confirmDelete = confirm("Delete this project?");

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `http://localhost:5000/api/projects/${id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        alert(result.message);

        loadAdminProjects();
        loadDashboardCounts();

    } catch (error) {
        console.error(error);
    }
}

loadAdminProjects();
async function loadDashboardCounts() {
    try {
        const [projectsRes, skillsRes, messagesRes] = await Promise.all([
            fetch("http://localhost:5000/api/projects"),
            fetch("http://localhost:5000/api/skills"),
            fetch("http://localhost:5000/api/contact")
        ]);

        const projects = await projectsRes.json();
        const skills = await skillsRes.json();
        const messages = await messagesRes.json();

       const projectCount = document.getElementById("projectCount");
const skillCount = document.getElementById("skillCount");
const contactCount = document.getElementById("contactCount");

if (projectCount) projectCount.innerText = projects.length;
if (skillCount) skillCount.innerText = skills.length;
if (contactCount) contactCount.innerText = messages.length;
    } catch (err) {
        console.error(err);
    }
}

loadDashboardCounts();
let editSkillId = null;

const skillForm = document.getElementById("skillForm");

if (skillForm) {

    skillForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const data = {
            name: document.getElementById("skillName").value,
            category: document.getElementById("skillCategory").value,
            level: Number(document.getElementById("skillLevel").value)
        };

        let url = "http://localhost:5000/api/skills";
        let method = "POST";

        if (editSkillId) {
            url = `http://localhost:5000/api/skills/${editSkillId}`;
            method = "PUT";
        }

        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        alert(result.message);

        editSkillId = null;

        skillForm.reset();

        loadAdminSkills();
        loadDashboardCounts();

        document.querySelector("#skillForm button").innerText = "Add Skill";
    });

}
async function loadAdminSkills() {

    const container = document.getElementById("admin-skills");

    if (!container) return;

    try {

        const response = await fetch("http://localhost:5000/api/skills");
        const skills = await response.json();

        container.innerHTML = "";

        skills.forEach(skill => {

            container.innerHTML += `
                <div class="admin-skill-card">

                    <h3>${skill.name}</h3>

                    <p><strong>Category:</strong> ${skill.category}</p>

                    <p><strong>Level:</strong> ${skill.level}%</p>

                    <button onclick="editSkill(
                        '${skill._id}',
                        '${skill.name}',
                        '${skill.category}',
                        '${skill.level}'
                    )">
                        Edit
                    </button>

                    <button onclick="deleteSkill('${skill._id}')">
                        Delete
                    </button>

                </div>
            `;

        });

    } catch (error) {
        console.error(error);
    }
}

loadAdminSkills();
function editSkill(id, name, category, level) {

    editSkillId = id;

    document.getElementById("skillName").value = name;
    document.getElementById("skillCategory").value = category;
    document.getElementById("skillLevel").value = level;

    document.querySelector("#skillForm button").innerText = "Update Skill";
}
async function deleteSkill(id) {

    const confirmDelete = confirm("Delete this skill?");

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `http://localhost:5000/api/skills/${id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        alert(result.message);

        loadAdminSkills();
        loadDashboardCounts();

    } catch (error) {
        console.error(error);
    }
}
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const data = {
            username: document.getElementById("username").value,
            password: document.getElementById("password").value
        };

        try {

            const response = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (result.success) {

                localStorage.setItem("isLoggedIn", "true");

                alert(result.message);

                window.location.href = "admin.html";

            } else {

                alert(result.message);

            }

        } catch (error) {
            console.error(error);
            alert("Unable to connect to the server.");
        }

    });

}
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("isLoggedIn");
        window.location.href = "login.html";
    });
}
async function loadMessages() {

    const container = document.getElementById("admin-messages");

    if (!container) return;

    try {

        const response = await fetch("http://localhost:5000/api/contact");

        const messages = await response.json();

        container.innerHTML = "";

        messages.forEach(message => {

            container.innerHTML += `
                <div class="admin-message-card">

                    <h3>${message.name}</h3>

                    <p><strong>Email:</strong> ${message.email}</p>

                    <p><strong>Subject:</strong> ${message.subject}</p>

                    <p>${message.message}</p>

                    <button onclick="deleteMessage('${message._id}')">
                        Delete
                    </button>

                </div>
                <br>
            `;

        });

    } catch (error) {
        console.error(error);
    }

}

loadMessages();
async function deleteMessage(id) {

    const confirmDelete = confirm("Delete this message?");

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `http://localhost:5000/api/contact/${id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        alert(result.message);

        loadMessages();
        loadDashboardCounts();

    } catch (error) {
        console.error(error);
    }

}
const searchProject = document.getElementById("searchProject");

if (searchProject) {

    searchProject.addEventListener("keyup", () => {

        const value = searchProject.value.toLowerCase();

        const cards = document.querySelectorAll(".admin-project-card");

        cards.forEach(card => {

            const title = card.querySelector("h3").innerText.toLowerCase();

            if (title.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}

if (searchProject) {
    searchProject.addEventListener("input", loadAdminProjects);
}