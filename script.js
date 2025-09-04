// Professional Portfolio JavaScript with Hover Scaling Effects
// Author: Neeharika Parasa

document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    initSmoothScrolling();
    
    // Enhanced hover scaling effects
    initHoverEffects();
    
    // Intersection Observer for scroll animations
    initScrollAnimations();
    
    // Dynamic stats counter
    initStatsCounter();
    
    // Contact form enhancements
    initContactEnhancements();
    
    // Mobile navigation toggle
    initMobileNavigation();
    
    // Performance optimization
    optimizePerformance();
    
});

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Add active state to navigation
                updateActiveNavLink(targetId);
            }
        });
    });
}

// Update active navigation link
function updateActiveNavLink(activeId) {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === activeId) {
            link.classList.add('active');
        }
    });
}

// Enhanced hover scaling effects
function initHoverEffects() {
    // Project cards enhanced hover effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.03) translateY(-8px) rotateY(2deg)';
            this.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0) rotateY(0deg)';
        });
        
        // Add subtle tilt effect based on mouse position
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `scale(1.03) translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    });
    
    // Skill tags hover effects
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) translateY(-2px)';
            this.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.3)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Contact methods enhanced hover
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach(method => {
        method.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) translateY(-4px)';
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
        });
        
        method.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.08) translateY(-2px)';
            this.style.boxShadow = '0 12px 35px rgba(139, 69, 19, 0.3)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
        });
    });
}

// Scroll-based animations using Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Stagger animation for cards
                const cards = entry.target.querySelectorAll('.project-card, .skill-category');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, index * 150);
                });
                
                // Counter animation for stats
                if (entry.target.classList.contains('about-stats')) {
                    animateStats();
                }
            }
        });
    }, observerOptions);
    
    // Observe sections and cards
    const sections = document.querySelectorAll('section, .section-card');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Initial setup for cards
    const cards = document.querySelectorAll('.project-card, .skill-category');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.95)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });
}

// Animated stats counter
function initStatsCounter() {
    let statsAnimated = false;
    
    window.animateStats = function() {
        if (statsAnimated) return;
        statsAnimated = true;
        
        const stats = [
            { element: document.querySelector('.stat-number'), target: 6, suffix: '+' },
            { element: document.querySelectorAll('.stat-number')[1], target: 3, suffix: '' },
            { element: document.querySelectorAll('.stat-number')[2], target: 1, suffix: '' }
        ];
        
        stats.forEach(stat => {
            if (stat.element) {
                animateNumber(stat.element, stat.target, stat.suffix);
            }
        });
    };
}

function animateNumber(element, target, suffix) {
    let current = 0;
    const increment = target / 60; // 60 frames for smooth animation
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 16); // ~60fps
}

// Contact form enhancements
function initContactEnhancements() {
    const contactMethods = document.querySelectorAll('.contact-method[href^="mailto"]');
    
    contactMethods.forEach(method => {
        method.addEventListener('click', function(e) {
            // Add click feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Track contact interaction
            if (typeof gtag !== 'undefined') {
                gtag('event', 'contact_click', {
                    'contact_method': 'email'
                });
            }
        });
    });
    
    const linkedinLink = document.querySelector('a[href*="linkedin"]');
    if (linkedinLink) {
        linkedinLink.addEventListener('click', function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'contact_click', {
                    'contact_method': 'linkedin'
                });
            }
        });
    }
}

// Mobile navigation toggle (basic implementation)
function initMobileNavigation() {
    // Create mobile menu toggle button
    const navContainer = document.querySelector('.nav-container');
    const navMenu = document.querySelector('.nav-menu');
    
    if (window.innerWidth <= 768) {
        const mobileToggle = document.createElement('button');
        mobileToggle.innerHTML = '☰';
        mobileToggle.classList.add('mobile-toggle');
        mobileToggle.style.cssText = `
            display: block;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--dark-brown);
            cursor: pointer;
            padding: 8px;
            border-radius: 4px;
            transition: all 0.3s ease;
        `;
        
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('mobile-open');
            this.style.transform = navMenu.classList.contains('mobile-open') ? 'rotate(90deg)' : 'rotate(0deg)';
        });
        
        navContainer.appendChild(mobileToggle);
        
        // Style mobile menu
        navMenu.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(250, 245, 240, 0.98);
            backdrop-filter: blur(10px);
            flex-direction: column;
            padding: 1rem;
            transform: translateY(-100%);
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            pointer-events: none;
        `;
        
        // Add mobile open styles
        const style = document.createElement('style');
        style.textContent = `
            .nav-menu.mobile-open {
                transform: translateY(0) !important;
                opacity: 1 !important;
                pointer-events: all !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Performance optimizations
function optimizePerformance() {
    // Lazy load images if any are added later
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Optimize scroll events
    let ticking = false;
    
    function updateScrollPosition() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollPosition);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick, { passive: true });
    
    // Preload critical resources
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = 'styles.css';
    link.as = 'style';
    document.head.appendChild(link);
}

// Utility function for random animations
function addRandomFloatingAnimation() {
    const floatingElements = document.querySelectorAll('.tech-tag, .skill-tag');
    
    floatingElements.forEach((element, index) => {
        const delay = Math.random() * 2000;
        const duration = 3000 + Math.random() * 2000;
        
        setTimeout(() => {
            element.style.animation = `float ${duration}ms ease-in-out infinite`;
        }, delay);
    });
    
    // Add CSS for floating animation
    if (!document.querySelector('#floating-keyframes')) {
        const style = document.createElement('style');
        style.id = 'floating-keyframes';
        style.textContent = `
            @keyframes float {
                0%, 100% { transform: translateY(0px) scale(1); }
                50% { transform: translateY(-5px) scale(1.02); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize floating animation after page load
window.addEventListener('load', () => {
    setTimeout(addRandomFloatingAnimation, 1000);
});

// Error handling and fallbacks
window.addEventListener('error', function(e) {
    console.warn('Portfolio JS Error:', e.message);
    // Graceful degradation - ensure basic functionality works
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Export functions for potential external use
window.PortfolioJS = {
    initHoverEffects,
    initScrollAnimations,
    animateStats,
    updateActiveNavLink
};