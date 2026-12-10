// Projects
const projects = [
    {
        title: "Snake AI",
        description: "An AI bot that was able to play Snake mostly well from Jonathan.",
        category: "Games",
        image: "images/snake.jpg",
        skills: [
            "Programming",
            "Analysis",
            "Software Engineering"
        ]
    },
    {
        title: "3D Raycasting",
        description: "A program from scratch in C++ that simulated raycasting as how 3D applications in the 1990s would have rendered",
        category: "Games",
        image: "images/raycast.png",
        skills: [
            "3D Programming",
            "Software Engineering",
            "Analysis"
        ]
    },
    {
        title: "Google",
        description: "Worked on Google as a team together during our time at Google.",
        category: "Websites",
        image: "images/google.avif",
        skills: [
            "Web Development",
            "Teamwork",
            "Planning"
        ]
    },
    {
        title: "Chrome",
        description: "Similar to the website, we worked on Google Chrome together as a team and with others at the company.",
        category: "Applications",
        image: "images/chrome.png",
        skills: [
            "Software Engineering",
            "Networking",
            "Teamwork"
        ]
    }
];

// Changing the footer
const year = new Date().getFullYear();
const footerCredits = document.getElementById("footer-credits");
footerCredits.innerText = `Jonathan Dervishi, Rick Bastien. ${year}`;

// Dark mode toggle
const darkModeButton = document.getElementById("dark-mode-button");
darkModeButton.addEventListener("click", (event) => {
    const body = document.querySelector("body");
    body.classList.toggle("dark");
    const darkModeEnabled = body.classList.contains("dark");

    // set the text
    if (darkModeEnabled) {
        darkModeButton.textContent = "Enable light mode";
    } else {
        darkModeButton.textContent = "Enable dark mode";
    }
});

// projects render
function renderProjects(projects) {
    const projectContainer = document.querySelector("#projects-container");
    projectContainer.textContent = "";

    for (const project of projects) {
        let technicalSkillsShowing = false;

        const card = document.createElement("div");
        const title = document.createElement("h3");
        const description = document.createElement("p");
        const image = document.createElement("img");

        card.classList.add("project-card");
        title.textContent = project.title;
        description.textContent = project.description;
        image.src = project.image;

        // button for this
        const skillsButton = document.createElement("button");
        skillsButton.textContent = "Technical Skills";
        skillsButton.addEventListener("click", (event) => {
            technicalSkillsShowing = !technicalSkillsShowing;

            if (technicalSkillsShowing) {
                skillsButton.textContent = "Description";
                description.textContent = project.skills.join(", ");
            } else {
                skillsButton.textContent = "Technical Skills";
                description.textContent = project.description;
            }

            event.stopPropagation();
        });

        card.appendChild(title);
        card.appendChild(image);
        card.appendChild(description);
        card.appendChild(skillsButton);
        projectContainer.appendChild(card);
    };
}

const getMessageInputCharacterCount = (x) => x.value.length;

function displayCharacterCounter() {
    const input = document.getElementById("message");
    input.maxLength = 200;
    document.getElementById("message-character-counter").textContent = `Message characters: ${getMessageInputCharacterCount(input)}/200`;
}

displayCharacterCounter();
renderProjects(projects);

// Setup filter buttons
const filterButtons = document.querySelectorAll(".category-filter");
for (filterButton of filterButtons) {
    filterButton.addEventListener("click", (event) => {
        const category = event.target.dataset.category;

        // filter category
        let matchingProjects;
        if (category === "All") {
            matchingProjects = projects;
        } else {
            matchingProjects = projects.filter((x) => x.category === category);
        }

        renderProjects(matchingProjects);

        // remove "active"
        filterButtons.forEach((b) => b.classList.remove("active"));
        event.target.classList.add("active");
        event.stopPropagation();
    });
}

// contact form
const contactForm = document.getElementById("contact-form");
const messageInput = document.getElementById("message");
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    // errors
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");

    // clean up message errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    if (!nameValue) {
        nameError.textContent = "Name cannot be empty!"
    }

    if (!emailValue.includes("@")) {
        emailError.textContent = "Email address does not contain an '@'";
    } else if (!emailValue.includes(".")) {
        emailError.textContent = "Email address does not contain an '.'";
    } else if (emailValue.lastIndexOf(".") < emailValue.lastIndexOf("@")) {
        emailError.textContent = "Email address does not have an '.' after the '@'";
    }

    if (messageValue.length < 20) {
        messageError.textContent = "Your message must be at least 20 characters";
    }

    // check for errors
    if (!nameError.textContent && !emailError.textContent && !messageError.textContent) {
        contactForm.classList.add("hidden");
        document.getElementById("email-success-message").textContent = `Thank you, ${nameValue}! Your message has been sent.`;
    }
});
// contact form message
messageInput.addEventListener("input", displayCharacterCounter);
