const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
	navbar.classList.toggle("open");
});

navbar.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => {
		navbar.classList.remove("open");
	});
});

// Auto fade-out intro after 2.5 seconds
const introElement = document.querySelector(".intro");
if (introElement) {
    setTimeout(() => {
        introElement.classList.add("fade-out");
    }, 2500);
    
    // Auto-scroll to home page after intro animation completes
    setTimeout(() => {
        const homeSection = document.getElementById("home");
        if (homeSection) {
            homeSection.scrollIntoView({ behavior: "smooth" });
        }
    }, 3600);
}

// Enhanced scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0) scale(1)";
            entry.target.classList.add("animated");
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll("section").forEach((section) => {
    if (!section.classList.contains("intro")) {
        observer.observe(section);
    }
});

// Observe cards with stagger effect
let cardDelay = 0;
document.querySelectorAll(".card:not(.certificate), .about-card, .contact-card, .stack-card").forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(24px) scale(0.95)";
    card.style.animation = "none";
    card.style.transitionDelay = (index * 0.1) + "s";
    observer.observe(card);
});

// Certificate scroll reveal effects
document.querySelectorAll(".certificate").forEach((cert) => {
    const certObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("scroll-reveal");
            }
        });
    }, { threshold: 0.2 });
    certObserver.observe(cert);
});

// Parallax for section backgrounds
window.addEventListener("scroll", () => {
    document.querySelectorAll("section::before").forEach((el) => {
        const yPos = window.scrollY * 0.5;
        el.style.transform = `translateY(${yPos}px)`;
    });
});

// Smooth parallax for images on scroll
document.querySelectorAll(".home-img img").forEach((img) => {
    window.addEventListener("scroll", () => {
        const rect = img.getBoundingClientRect();
        const yPos = (window.innerHeight - rect.top) * 0.1;
        img.style.transform = `translateY(${yPos}px) scale(1)`;
    });
});

// Smooth scroll reveal for text elements
document.querySelectorAll("h1, h2, h3, p, .btn").forEach((el) => {
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    elementObserver.observe(el);
});