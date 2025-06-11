// Basic script for smooth scrolling or future interactivity

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simple mobile navigation toggle (can be enhanced)
// This part is very basic and assumes a specific structure if you add a menu icon
// For a real toggle, you'd add a hamburger icon and toggle a class on the nav ul

/*
const navToggle = document.querySelector('.nav-toggle'); // You'd need to add this element in HTML
const navLinks = document.querySelector('nav ul');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
}
*/
