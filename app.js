// 1. Navbar style change on scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Color Transition Logic
const sections = document.querySelectorAll('.scroll-section');

// Define your color palette for each section
// Home (white), Features (blue), About (orange), Contact (green)
const sectionColors = ['#ffffff', '#e3f2fd', '#fff3e0', '#e8f5e9'];

const observerOptions = {
    threshold: 0.6 // Change color when section is 60% visible
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Get the index of the visible section
            const index = Array.from(sections).indexOf(entry.target);
            
            // Update the CSS variable on the document root
            document.documentElement.style.setProperty('--bg-color', sectionColors[index]);
        }
    });
}, observerOptions);

sections.forEach((section) => {
    observer.observe(section);
});