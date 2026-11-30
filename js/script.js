const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Open and close the mobile menu
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuToggle.innerHTML = "✕";
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

// Close menu after clicking a navigation link
const links = navLinks.querySelectorAll("a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});