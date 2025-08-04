const navMenu = document.getElementById("nav-menu");
const hamburger = document.getElementById("hamburger");
const navLink = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("left-[0]");
        hamburger.classList.toggle('ri-close-large-line')
    });
