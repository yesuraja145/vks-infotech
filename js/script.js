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

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function () {

        document.querySelectorAll('.nav-links a')
            .forEach(item => item.classList.remove('active'));

        this.classList.add('active');
    });
});

// Automatically close mobile menu when scrolling
window.addEventListener('scroll', function () {

    const navLinks = document.querySelector('.nav-links');

    if (navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
    }

});

// Close mobile menu when clicking outside
document.addEventListener('click', function (event) {

    const navLinks = document.querySelector('.nav-links');
    const menuToggle = document.querySelector('.menu-toggle');

    if (
        navLinks.classList.contains('show') &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navLinks.classList.remove('show');
    }

});