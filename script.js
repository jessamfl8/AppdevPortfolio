
// ==========================================
// MOBILE MENU TOGGLE
// ==========================================

// ==========================================
// PROJECTS
// ==========================================

const projects = [

    {
        title: "HTML Portfolio Website",
        description: "A responsive personal portfolio website created using HTML, CSS, and JavaScript."
    },

    {
        title: "Python Programming Activities",
        description: "Collection of Python exercises involving conditions, loops, and functions."
    },

    {
        title: "Quotivate",
        description: "A motivational quotes application concept designed to inspire users every day."
    }

];

const projectContainer = document.getElementById("projectsContainer");

for (let i = 0; i < projects.length; i++) {

    projectContainer.innerHTML += `

        <div class="project-card">

            <h3>${projects[i].title}</h3>

            <p>${projects[i].description}</p>

        </div>

    `;

}

// ==========================================
// HOBBIES
// ==========================================

const hobbies = [

    {
        icon: "fas fa-house",
        hobby: "Cleaning and Organizing the House"
    },

    {
        icon: "fas fa-book-open",
        hobby: "Reading Motivational Books"
    },

    {
        icon: "fas fa-tv",
        hobby: "Watching K-Dramas"
    },

    {
        icon: "fas fa-camera",
        hobby: "Photography"
    }

];

const hobbyContainer = document.getElementById("hobbiesContainer");

for (let i = 0; i < hobbies.length; i++) {

    hobbyContainer.innerHTML += `

        <div class="hobby-card">

            <i class="${hobbies[i].icon}"></i>

            <span>${hobbies[i].hobby}</span>

        </div>

    `;

}

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Close the menu after clicking a navigation link (mobile)

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});


// ==========================================
// ACTIVE NAVIGATION LINK WHILE SCROLLING
// ==========================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ==========================================
// FADE-IN ANIMATION ON SCROLL
// ==========================================

// Add the fade class to the elements we want to animate

const fadeElements = document.querySelectorAll(
    ".card, .project-card, .hobby-card, .contact-container, .section-title, .section-text"
);

fadeElements.forEach(element => {
    element.classList.add("fade");
});


const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

fadeElements.forEach(element => {

    observer.observe(element);

});


// ==========================================
// CONTACT FORM
// (Front-end only, no backend)
// ==========================================

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Thank you! Your message has been prepared. (This portfolio uses HTML only, so no message is actually sent.)");

    form.reset();
})