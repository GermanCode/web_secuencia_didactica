// Smooth scrolling function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Toggle details function for activity cards
function toggleDetails(activityNumber) {
    const card = document.querySelector(`[data-actividad="${activityNumber}"]`);
    const button = card.querySelector('.btn-details');
    const icon = button.querySelector('i');
    
    // Toggle card expansion (you can add more detailed content here)
    card.classList.toggle('expanded');
    
    // Toggle button text and icon
    if (card.classList.contains('expanded')) {
        button.innerHTML = '<i class="fas fa-chevron-up"></i> Ocultar Detalles';
        // Add expanded content animation
        card.style.transform = 'scale(1.02)';
    } else {
        button.innerHTML = '<i class="fas fa-chevron-down"></i> Ver Detalles';
        card.style.transform = 'scale(1)';
    }
}

// Mobile navigation toggle
function toggleMobileNav() {
    const navMenu = document.querySelector('.nav-menu');
    const navToggle = document.querySelector('.nav-toggle');
    
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loading');
        }
    });
}, observerOptions);

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const scrolled = window.scrollY > 50;
    
    if (scrolled) {
        navbar.style.background = 'rgba(248, 249, 250, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#F8F9FA';
        navbar.style.backdropFilter = 'none';
    }
}

// Parallax effect for hero section
function handleParallax() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    const stars = document.querySelectorAll('.star');
    
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    stars.forEach((star, index) => {
        const speed = 0.2 + (index * 0.1);
        star.style.transform = `translateY(${scrolled * speed}px)`;
    });
}

// Activity card hover effects
function addCardHoverEffects() {
    const cards = document.querySelectorAll('.actividad-card, .objetivo-card, .recurso-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('expanded')) {
                card.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
}

// Floating animation for books
function animateFloatingBooks() {
    const books = document.querySelectorAll('.book');
    
    books.forEach((book, index) => {
        const randomDelay = Math.random() * 2;
        const randomDuration = 3 + Math.random() * 2;
        
        book.style.animationDelay = `${randomDelay}s`;
        book.style.animationDuration = `${randomDuration}s`;
    });
}

// Progress indicator
function createProgressIndicator() {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.innerHTML = '<div class="progress-fill"></div>';
    
    const style = document.createElement('style');
    style.textContent = `
        .progress-bar {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: rgba(255, 255, 255, 0.2);
            z-index: 9999;
        }
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #FF6B6B, #4ECDC4);
            width: 0%;
            transition: width 0.3s ease;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(progressBar);
    
    return progressBar.querySelector('.progress-fill');
}

// Update progress indicator
function updateProgress() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressFill.style.width = `${scrollPercent}%`;
    }
}

// Add click effects to buttons
function addButtonEffects() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-actividad');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Typewriter effect for hero title
function typewriterEffect() {
    const titleLines = document.querySelectorAll('.title-line');
    
    titleLines.forEach((line, index) => {
        const text = line.textContent;
        line.textContent = '';
        line.style.opacity = '1';
        
        setTimeout(() => {
            let i = 0;
            const timer = setInterval(() => {
                line.textContent += text[i];
                i++;
                if (i >= text.length) {
                    clearInterval(timer);
                }
            }, 100);
        }, index * 1000);
    });
}

// Add loading states for external links
function addLoadingStates() {
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';
            this.style.pointerEvents = 'none';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.pointerEvents = 'auto';
            }, 2000);
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize progress indicator
    const progressFill = createProgressIndicator();
    
    // Add event listeners
    window.addEventListener('scroll', () => {
        handleNavbarScroll();
        handleParallax();
        updateProgress();
    });
    
    // Initialize mobile navigation
    const navToggle = document.querySelector('.nav-toggle');
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileNav);
    }
    
    // Initialize animations and effects
    addCardHoverEffects();
    animateFloatingBooks();
    addButtonEffects();
    addLoadingStates();
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.section, .actividad-card, .objetivo-card, .recurso-card');
    animatedElements.forEach(el => observer.observe(el));
    
    // Add smooth scrolling to navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Initialize typewriter effect after a delay
    setTimeout(typewriterEffect, 500);
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close any expanded cards
            const expandedCards = document.querySelectorAll('.actividad-card.expanded');
            expandedCards.forEach(card => {
                card.classList.remove('expanded');
                const button = card.querySelector('.btn-details');
                button.innerHTML = '<i class="fas fa-chevron-down"></i> Ver Detalles';
                card.style.transform = 'scale(1)';
            });
        }
    });
    
    // Add focus management for accessibility
    const focusableElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #FF6B6B';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});

// Add resize handler for responsive adjustments
window.addEventListener('resize', function() {
    // Recalculate animations on resize
    animateFloatingBooks();
    
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        const navMenu = document.querySelector('.nav-menu');
        const navToggle = document.querySelector('.nav-toggle');
        
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
});

// Performance optimization: throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    handleNavbarScroll();
    handleParallax();
    updateProgress();
}, 16)); // ~60fps

// Add error handling for external links
window.addEventListener('error', function(e) {
    console.warn('Error loading resource:', e.target.src || e.target.href);
}, true);

// Add service worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

