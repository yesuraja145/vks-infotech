
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Function to close mobile menu
function closeMenu() {
    navLinks.classList.remove("show");
    menuToggle.innerHTML = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
}

// Open and close hamburger menu
menuToggle.addEventListener("click", function (event) {
    event.stopPropagation();

    if (navLinks.classList.contains("show")) {
        closeMenu();
    } else {
        navLinks.classList.add("show");
        menuToggle.innerHTML = "✕";
        menuToggle.setAttribute("aria-expanded", "true");
    }
});

// Close menu after clicking a navigation link
const links = navLinks.querySelectorAll("a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        closeMenu();

        document.querySelectorAll(".nav-links a")
            .forEach(item => item.classList.remove("active"));

        this.classList.add("active");
    });
});

// Automatically close menu when scrolling
window.addEventListener("scroll", function () {
    if (navLinks.classList.contains("show")) {
        closeMenu();
    }
});

// Close menu when clicking outside
document.addEventListener("click", function (event) {
    if (
        navLinks.classList.contains("show") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }
});

// Go to Top Button
const goToTopBtn = document.getElementById("go-to-top");

// Show button when scrolling down
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        goToTopBtn.classList.add("show");
    } else {
        goToTopBtn.classList.remove("show");
    }
});

// Scroll to top when clicked
goToTopBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
