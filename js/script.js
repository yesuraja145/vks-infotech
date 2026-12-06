/* =========================================
   1. SERVICE DATA & CONFIGURATION
   ========================================= */

const WHATSAPP_NUMBER = "919843684175";

const SERVICE_DETAILS = {
    it: {
        image: "images/IT-service.png",
        imageAlt: "Laptop and computer IT support",
        icon: "⚙️",
        category: "IT Solutions",
        title: "Reliable End-to-End IT Infrastructure & Support",
        overview:
            "Keep your office running without unexpected downtime. From hardware repairs and secure office networking to preventive maintenance, we handle your complete IT setup so your team stays productive.",
        items: [
            {
                title: "Laptop, Desktop, and Printer Services:",
                desc: "Chip-level diagnostics, hardware upgrades (RAM/SSD), OS installation, and multi-function printer troubleshooting for all major brands."
            },
            {
                title: "Networking and Firewall Setup:",
                desc: "Structured LAN/Wi-Fi cabling, router configuration, VPN setup, and firewall deployment to protect your internal network."
            },
            {
                title: "Data Recovery:",
                desc: "Safe retrieval of lost, corrupted, or accidentally deleted files from hard drives, SSDs, USB drives, and RAID arrays."
            },
            {
                title: "Annual Maintenance Contracts (AMC):",
                desc: "Scheduled preventive checkups, priority on-site support, and remote troubleshooting under predictable yearly plans."
            }
        ],
        whatsappMessage: "Hello VKS Infotech, I would like to enquire about your IT Solutions."
    },
    software: {
        image: "images/software.jpg",
        imageAlt: "Business software solutions",
        icon: "💻",
        category: "Software Solutions",
        title: "Ready-to-Use Business Software & Web Presence",
        overview:
            "Digitize your daily operations and establish a credible online presence. We provide specialized ready-made software alongside custom web and email solutions tailored for growing businesses.",
        items: [
            {
                title: "Ready-Made Online Billing Software:",
                desc: "Fast GST-ready invoicing, inventory tracking, customer ledger management, and real-time sales reports accessible from anywhere."
            },
            {
                title: "Ready-Made Fire Extinguisher Software:",
                desc: "Specialized compliance tool to track cylinder expiry dates, AMC schedules, refilling history, and automated client reminders."
            },
            {
                title: "Website Designing and Domain Management:",
                desc: "Responsive, mobile-friendly business websites paired with domain registration, SSL security, and reliable hosting management."
            },
            {
                title: "Business Mailbox Setup:",
                desc: "Professional @yourdomain.com email accounts with spam filtering, mobile sync, and centralized admin control."
            }
        ],
        whatsappMessage: "Hello VKS Infotech, I would like to request a demo for your Software Solutions."
    },
    security: {
        image: "images/security.png",
        imageAlt: "CCTV security camera",
        icon: "🛡️",
        category: "Security Solutions",
        title: "Smart Surveillance & Access Control Systems",
        overview:
            "Protect your premises, assets, and workforce around the clock. We design and install high-definition surveillance and automated attendance systems tailored to offices, warehouses, and retail spaces.",
        items: [
            {
                title: "CCTV Surveillance Systems:",
                desc: "Indoor and outdoor IP/HD cameras with night vision, motion alerts, DVR/NVR storage, and live remote viewing on your smartphone."
            },
            {
                title: "Biometric Access Control & Attendance Management:",
                desc: "Fingerprint, facial recognition, and RFID card systems integrated with automated shift tracking, leave management, and payroll-ready reports."
            }
        ],
        whatsappMessage: "Hello VKS Infotech, I would like to book a site survey for Security Solutions."
    },
    automation: {
        image: "images/Automation-Solutions.png",
        imageAlt: "Industrial, home and IoT automation solutions",
        icon: "🚀",
        category: "Automation Solutions",
        title: "Industrial, Home & IoT Automation",
        overview:
            "Reduce manual effort, cut energy waste, and gain real-time control over your machines and facilities through custom-engineered automation and smart sensors.",
        items: [
            {
                title: "Customised Industrial Automation:",
                desc: "PLC programming, sensor integration, relay control panels, and process automation designed to improve shop-floor accuracy and output."
            },
            {
                title: "Home Automation:",
                desc: "Centralized app and voice control for lighting, HVAC, curtains, smart locks, and security scenes."
            },
            {
                title: "IoT Projects:",
                desc: "End-to-end Internet of Things prototypes and deployments featuring live sensor dashboards, cloud data logging, and automated alerts."
            }
        ],
        whatsappMessage: "Hello VKS Infotech, I would like to discuss an Automation / IoT project."
    }
};


/* =========================================
   2. MOBILE NAVIGATION MENU
   ========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = navLinks.querySelectorAll("a");

function closeMenu() {
    navLinks.classList.remove("show");
    menuToggle.innerHTML = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
}

function openMenu() {
    navLinks.classList.add("show");
    menuToggle.innerHTML = "✕";
    menuToggle.setAttribute("aria-expanded", "true");
}

menuToggle.addEventListener("click", function (event) {
    event.stopPropagation();
    navLinks.classList.contains("show") ? closeMenu() : openMenu();
});

navItems.forEach(function (link) {
    link.addEventListener("click", function (event) {
        closeMenu();

        navItems.forEach(item => item.classList.remove("active"));
        this.classList.add("active");

        if (this.getAttribute("href") === "#home") {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });
});

document.addEventListener("click", function (event) {
    if (
        navLinks.classList.contains("show") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }
});


/* =========================================
   3. SERVICE DETAIL MODAL
   ========================================= */

const serviceModal = document.getElementById("service-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const modalContactBtn = document.getElementById("modal-contact-btn");

function openServiceModal(serviceKey) {
    const data = SERVICE_DETAILS[serviceKey];
    if (!data) return;

    const modalImg = document.getElementById("modal-image");
    modalImg.src = data.image;
    modalImg.alt = data.imageAlt;

    document.getElementById("modal-icon").textContent = data.icon;
    document.getElementById("modal-category").textContent = data.category;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-overview").textContent = data.overview;

    document.getElementById("modal-list").innerHTML = data.items
        .map(item => `<li><strong>${item.title}</strong> ${item.desc}</li>`)
        .join("");

    const encodedMsg = encodeURIComponent(data.whatsappMessage);
    document.getElementById("modal-whatsapp-btn").href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

    serviceModal.classList.add("show");
    serviceModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModalBtn.focus();
}

function closeServiceModal() {
    serviceModal.classList.remove("show");
    serviceModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.querySelectorAll(".view-more[data-service]").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
        event.preventDefault();
        openServiceModal(this.getAttribute("data-service"));
    });
});

closeModalBtn.addEventListener("click", closeServiceModal);
modalContactBtn.addEventListener("click", closeServiceModal);

serviceModal.addEventListener("click", function (event) {
    if (event.target === serviceModal) {
        closeServiceModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && serviceModal.classList.contains("show")) {
        closeServiceModal();
    }
});


/* =========================================
   4. SCROLL EFFECTS & GO-TO-TOP BUTTON
   ========================================= */

const goToTopBtn = document.getElementById("go-to-top");
const sections = document.querySelectorAll("#home, #services, #about, #contact");
const header = document.querySelector("header");

function updateActiveLink() {
    let currentSection = "";
    const scrollPosition = window.scrollY + header.offsetHeight + 100;

    sections.forEach(function (section) {
        if (scrollPosition >= section.offsetTop) {
            currentSection = section.getAttribute("id");
        }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
        currentSection = "contact";
    }

    navItems.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

// Combined Scroll Listener
window.addEventListener("scroll", function () {
    // 1. Close mobile menu while scrolling
    if (navLinks.classList.contains("show")) {
        closeMenu();
    }

    // 2. Toggle Go-to-Top button visibility
    if (window.scrollY > 300) {
        goToTopBtn.classList.add("show");
    } else {
        goToTopBtn.classList.remove("show");
    }

    // 3. Highlight current section in navbar
    updateActiveLink();
});

goToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("load", updateActiveLink);