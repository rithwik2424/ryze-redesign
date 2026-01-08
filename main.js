// ====== PAGE TRANSITIONS ======
// Store current page and handle navigation
let currentPage = window.location.pathname;

// Smooth page transition function
function navigateToPage(url) {
    // Don't transition if it's the same page
    if (url === currentPage || url === '#') return;
    
    // Add page transition class to body
    document.body.classList.add('page-transition-out');
    
    // Wait for animation to complete
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}

// Handle all internal link clicks
document.addEventListener('click', (e) => {
    // Check if link is internal
    const link = e.target.closest('a');
    if (!link) return;
    
    const href = link.getAttribute('href');
    
    // Check if it's an internal page link (not #anchor or external)
    if (href && 
        !href.startsWith('#') && 
        !href.startsWith('http') && 
        href.endsWith('.html')) {
        
        e.preventDefault();
        navigateToPage(href);
    }
});

// Add page transition class on page load
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('page-transition-in');
    
    // Remove transition class after animation
    setTimeout(() => {
        document.body.classList.remove('page-transition-in');
    }, 300);
});

// ====== MOBILE NAVIGATION ======
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Animate hamburger to X
        const spans = hamburger.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// ====== PAGE-SPECIFIC ANIMATIONS ======
function initPageAnimations() {
    const page = window.location.pathname;
    
    // Homepage animations
    if (page.includes('index.html') || page === '/') {
        animateDashboard();
        animateHeroElements();
    }
    
    // Services page animations
    if (page.includes('services.html')) {
        animateSolutionCards();
        animateIntegrationLogos();
    }
    
    // About page animations
    if (page.includes('about.html')) {
        animateTeamMembers();
        animateMissionStats();
    }
    
    // All pages animations
    animatePageElements();
}

// ====== DASHBOARD ANIMATIONS (Homepage) ======
function animateDashboard() {
    const dashboard = document.querySelector('.dashboard-preview');
    if (!dashboard) return;
    
    // Animate keyword items
    const keywordItems = dashboard.querySelectorAll('.keyword-item');
    keywordItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 300 + (index * 100));
    });
    
    // Animate metric bars
    const bars = dashboard.querySelectorAll('.bar-fill');
    bars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.transition = 'width 1s cubic-bezier(0.4, 0, 0.2, 1)';
            bar.style.width = width;
        }, 500 + (index * 200));
    });
    
    // Animate numbers
    const numbers = dashboard.querySelectorAll('.metric-value, .score-value, .budget-amount');
    numbers.forEach((number, index) => {
        const original = number.textContent;
        if (original && !isNaN(original.replace('$', ''))) {
            number.textContent = '0';
            setTimeout(() => {
                animateCountUp(number, original);
            }, 600 + (index * 150));
        }
    });
}

// ====== HERO ANIMATIONS ======
function animateHeroElements() {
    // Animate hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            heroTitle.style.transition = 'all 0.8s ease';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 200);
    }
    
    // Animate stats
    const stats = document.querySelectorAll('.stat');
    stats.forEach((stat, index) => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            stat.style.transition = `all 0.6s ease ${index * 0.2}s`;
            stat.style.opacity = '1';
            stat.style.transform = 'translateY(0)';
        }, 300 + (index * 100));
        
        // Animate number counting
        const number = stat.querySelector('.stat-number');
        if (number) {
            const value = number.textContent;
            number.textContent = '0';
            
            setTimeout(() => {
                animateCountUp(number, value);
            }, 600 + (index * 200));
        }
    });
}

// ====== SOLUTION CARDS ANIMATIONS (Services Page) ======
function animateSolutionCards() {
    const cards = document.querySelectorAll('.solution-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.95)';
        
        // Staggered entrance
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, 300 + (index * 150));
        
        // Hover effect
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ====== INTEGRATION LOGO ANIMATIONS ======
function animateIntegrationLogos() {
    const logos = document.querySelectorAll('.integration');
    logos.forEach((logo, index) => {
        logo.style.opacity = '0';
        logo.style.transform = 'scale(0.8) rotate(-10deg)';
        
        setTimeout(() => {
            logo.style.transition = 'all 0.5s ease';
            logo.style.opacity = '1';
            logo.style.transform = 'scale(1) rotate(0deg)';
            
            // Add pulsing animation
            setTimeout(() => {
                logo.style.animation = 'logoPulse 2s infinite alternate';
            }, 500);
        }, 400 + (index * 100));
    });
}

// ====== TEAM MEMBER ANIMATIONS (About Page) ======
function animateTeamMembers() {
    const members = document.querySelectorAll('.team-member');
    members.forEach((member, index) => {
        member.style.opacity = '0';
        member.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            member.style.transition = 'all 0.6s ease';
            member.style.opacity = '1';
            member.style.transform = 'translateX(0)';
            
            // Add hover animation
            member.addEventListener('mouseenter', () => {
                member.style.transform = 'translateY(-10px)';
            });
            
            member.addEventListener('mouseleave', () => {
                member.style.transform = 'translateY(0)';
            });
        }, 300 + (index * 200));
    });
}

// ====== MISSION STATS ANIMATIONS ======
function animateMissionStats() {
    const stats = document.querySelectorAll('.mission-stat');
    stats.forEach((stat, index) => {
        const number = stat.querySelector('.stat-value');
        if (number) {
            const value = number.textContent;
            number.textContent = '0';
            
            setTimeout(() => {
                animateCountUp(number, value);
            }, 800 + (index * 300));
        }
    });
}

// ====== GENERAL PAGE ELEMENTS ANIMATION ======
function animatePageElements() {
    // Animate feature cards on all pages
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
    });
    
    // Animate section headers
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach((header, index) => {
        header.style.opacity = '0';
        
        setTimeout(() => {
            header.style.transition = 'opacity 0.8s ease';
            header.style.opacity = '1';
        }, 300 + (index * 200));
    });
}

// ====== PRICING TOGGLE FUNCTIONALITY ======
const pricingToggle = document.getElementById('pricingToggle');
const toggleLabels = document.querySelectorAll('.toggle-label');
const priceAmounts = document.querySelectorAll('.amount');

if (pricingToggle) {
    pricingToggle.addEventListener('change', function() {
        const isYearly = this.checked;
        
        // Update toggle label active state
        toggleLabels.forEach(label => {
            if ((isYearly && label.dataset.period === 'yearly') ||
                (!isYearly && label.dataset.period === 'monthly')) {
                label.classList.add('active');
                label.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    label.style.transform = 'scale(1)';
                }, 300);
            } else {
                label.classList.remove('active');
            }
        });
        
        // Update price amounts with animation
        priceAmounts.forEach(amount => {
            const priceContainer = amount.closest('.price-amount');
            const monthlyPrice = priceContainer.dataset.monthly;
            const yearlyPrice = priceContainer.dataset.yearly;
            
            if (monthlyPrice && yearlyPrice) {
                // Animate price change
                const targetPrice = isYearly ? yearlyPrice : monthlyPrice;
                
                // Add bounce effect
                amount.style.transform = 'scale(1.2)';
                amount.style.transition = 'transform 0.3s ease';
                
                setTimeout(() => {
                    animateCountUp(amount, targetPrice);
                    amount.style.transform = 'scale(1)';
                }, 200);
            }
        });
    });
}

// ====== ANIMATION HELPERS ======
function animateCountUp(element, target) {
    const current = parseFloat(element.textContent.replace('$', '')) || 0;
    const final = parseFloat(target.replace('$', ''));
    const duration = 1000;
    const steps = 30;
    const increment = (final - current) / steps;
    let count = current;
    
    const timer = setInterval(() => {
        count += increment;
        
        if ((increment > 0 && count >= final) || (increment < 0 && count <= final)) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = target.includes('$') 
                ? '$' + Math.round(count) 
                : Math.round(count);
        }
    }, duration / steps);
}

// ====== SCROLL-BASED ANIMATIONS ======
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            
            // If it's a card, add specific animation
            if (entry.target.classList.contains('feature-card') || 
                entry.target.classList.contains('solution-card')) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
            
            scrollObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.feature-card, .solution-card, .case-study, .pricing-card, .team-member'
    );
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        scrollObserver.observe(el);
    });
    
    // Initialize page-specific animations
    initPageAnimations();
});

// ====== FORM ANIMATIONS ======
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.transform = 'scale(1.02)';
            input.style.boxShadow = '0 5px 15px rgba(99, 102, 241, 0.2)';
        });
        
        input.addEventListener('blur', () => {
            input.style.transform = 'scale(1)';
            input.style.boxShadow = 'none';
        });
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        if (submitBtn) {
            // Add submit animation
            submitBtn.style.transform = 'scale(0.95)';
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            
            // Simulate API call
            setTimeout(() => {
                // Success animation
                submitBtn.style.backgroundColor = '#10B981';
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Success!';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    submitBtn.style.transform = 'scale(1)';
                    submitBtn.style.backgroundColor = '';
                    submitBtn.innerHTML = 'Submit';
                    this.reset();
                }, 2000);
            }, 1500);
        }
    });
});

// ====== CSS ANIMATION KEYFRAMES ======
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeInLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes logoPulse {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        .page-transition-out {
            animation: fadeOut 0.3s ease forwards;
        }
        
        .page-transition-in {
            animation: fadeIn 0.3s ease forwards;
        }
        
        @keyframes fadeOut {
            to {
                opacity: 0;
                transform: translateY(20px);
            }
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .feature-card:hover,
        .solution-card:hover,
        .team-member:hover {
            animation: float 3s ease-in-out infinite;
        }
        
        .integration:hover {
            animation: logoPulse 0.5s ease infinite alternate;
        }
    `;
    document.head.appendChild(style);
}

// Add animation styles on page load
document.addEventListener('DOMContentLoaded', () => {
    addAnimationStyles();
});

// ====== CLOSE MOBILE MENU ON OUTSIDE CLICK ======
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ====== SMOOTH SCROLLING ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ====== ADD SCROLL EFFECT TO HEADER ======
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// ====== INITIALIZE ON PAGE LOAD ======
console.log('Ryze.ai Website with Animations Loaded!');