// Welcome Message
console.log("Welcome to Muhammad Ilyas Portfolio!");

// Show current year in console
const currentYear = new Date().getFullYear();

console.log("Current Year: " + currentYear);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});// Fetch GitHub Projects

const username = "muhammadilyas141635-boop";

const projectContainer = document.getElementById("github-projects");

fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to fetch GitHub projects");
        }

        return response.json();
    })
    .then(repositories => {

        projectContainer.innerHTML = "";

        if (repositories.length === 0) {
            projectContainer.textContent = "No public projects found.";
            return;
        }

        repositories.forEach(repo => {

            const projectCard = document.createElement("div");
            projectCard.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description available.";

            const language = document.createElement("p");

const technologies = repo.language === "C#"
    ? "C# | .NET"
    : (repo.language || "Not specified");

language.textContent = "Technologies: " + technologies;

            const link = document.createElement("a");
            link.href = repo.html_url;
            link.textContent = "View Project";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "project-btn";

            projectCard.appendChild(title);
            projectCard.appendChild(description);
            projectCard.appendChild(language);
            projectCard.appendChild(link);

            projectContainer.appendChild(projectCard);

        });

    })
    .catch(error => {
        console.error(error);

        projectContainer.textContent =
            "Unable to load GitHub projects. Please try again later.";
    });
