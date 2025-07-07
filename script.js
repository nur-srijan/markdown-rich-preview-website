// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const body = document.body;

// Toggle mobile menu
function toggleMobileMenu() {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navLinks.setAttribute('data-visible', !isExpanded);
    
    // Toggle body scroll
    body.style.overflow = !isExpanded ? 'hidden' : '';
    
    // Animate menu items
    const navItems = navLinks.querySelectorAll('li');
    if (!isExpanded) {
        navLinks.style.display = 'flex';
        setTimeout(() => {
            navLinks.setAttribute('data-visible', 'true');
            navItems.forEach((item, index) => {
                item.style.animation = `fadeIn 0.3s ease forwards ${index * 0.1}s`;
            });
        }, 10);
    } else {
        navItems.forEach(item => {
            item.style.animation = '';
        });
        setTimeout(() => {
            navLinks.style.display = 'none';
        }, 300);
    }
}

// Close menu when clicking on a link
function closeMobileMenu() {
    if (window.innerWidth <= 768) {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.setAttribute('data-visible', 'false');
        body.style.overflow = '';
        
        const navItems = navLinks.querySelectorAll('li');
        navItems.forEach(item => {
            item.style.animation = '';
        });
        
        setTimeout(() => {
            navLinks.style.display = 'none';
        }, 300);
    }
}

// Initialize mobile menu
function initMobileMenu() {
    if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
        navLinks.setAttribute('data-visible', 'false');
    } else {
        navLinks.style.display = 'flex';
        navLinks.removeAttribute('data-visible');
    }
}

// Event Listeners
if (navToggle && navLinks) {
    // Toggle menu on button click
    navToggle.addEventListener('click', toggleMobileMenu);
    
    // Close menu when clicking on a nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            initMobileMenu();
            // If menu was open and we resize to desktop, reset the toggle button
            if (window.innerWidth > 768) {
                navToggle.setAttribute('aria-expanded', 'false');
                body.style.overflow = '';
            }
        }, 250);
    });
    
    // Initialize on load
    document.addEventListener('DOMContentLoaded', () => {
        initMobileMenu();
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Don't prevent default for external links
        if (this.getAttribute('href').startsWith('http')) {
            return;
        }
        
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for fixed header
                behavior: 'smooth'
            });
            
            // Update URL without jumping
            history.pushState(null, null, targetId);
        }
    });
});
