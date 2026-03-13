// ===== ADVANCED CUSTOM CURSOR =====
const cursorOuter = document.createElement('div');
const cursorInner = document.createElement('div');

cursorOuter.className = 'cursor-outer';
cursorInner.className = 'cursor-inner';

document.body.appendChild(cursorOuter);
document.body.appendChild(cursorInner);

let mouseX = 0;
let mouseY = 0;
let cursorOuterX = 0;
let cursorOuterY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursorInner.style.left = (mouseX - 4) + 'px';
    cursorInner.style.top = (mouseY - 4) + 'px';
    cursorInner.classList.add('active');
    cursorOuter.classList.add('active');
});

// Smooth animation for outer cursor
function animateCursor() {
    cursorOuterX += (mouseX - cursorOuterX) * 0.2;
    cursorOuterY += (mouseY - cursorOuterY) * 0.2;
    
    cursorOuter.style.left = (cursorOuterX - 20) + 'px';
    cursorOuter.style.top = (cursorOuterY - 20) + 'px';
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

// Hover effects on interactive elements
document.querySelectorAll('a, button, input, textarea, .cta-btn, .package-btn, .faq-question').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOuter.classList.add('hover');
        cursorInner.classList.add('hover');
    });
    
    el.addEventListener('mouseleave', () => {
        cursorOuter.classList.remove('hover');
        cursorInner.classList.remove('hover');
    });
});

// Hide cursor on mouse leave
document.addEventListener('mouseleave', () => {
    cursorOuter.classList.remove('active');
    cursorInner.classList.remove('active');
});

// Show cursor on mouse enter
document.addEventListener('mouseenter', () => {
    cursorOuter.classList.add('active');
    cursorInner.classList.add('active');
});

// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('#nav-menu li a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Animation on Scroll observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
});

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// FAQ Accordion functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const faqItem = this.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all other FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Toggle current item
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.getElementById('hero');
    if (hero) {
        hero.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    }
});

// Add glow effect to buttons on hover
document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.animation = 'glow 0.6s ease-out';
    });
});

// Animate numbers on scroll
const animateNumbers = () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    entry.target.classList.add('animated');
                    const finalValue = entry.target.textContent;
                    const isPercentage = finalValue.includes('%');
                    const isMultiplier = finalValue.includes('x');
                    const isPlus = finalValue.includes('+');
                    
                    let numericValue = parseFloat(finalValue);
                    let startValue = 0;
                    const duration = 2000;
                    const startTime = Date.now();
                    
                    const animate = () => {
                        const elapsed = Date.now() - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const currentValue = Math.floor(startValue + (numericValue - startValue) * progress);
                        
                        let displayValue = currentValue.toString();
                        if (isPercentage) displayValue += '%';
                        if (isMultiplier) displayValue += 'x';
                        if (isPlus) displayValue += '+';
                        
                        entry.target.textContent = displayValue;
                        
                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        } else {
                            entry.target.textContent = finalValue;
                        }
                    };
                    
                    animate();
                }
            });
        });
        observer.observe(stat);
    });
};

animateNumbers();

// Mouse tracking effect for cards
document.querySelectorAll('.stat-card, .problem-card, .solution-card, .package-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});

// Add text animation on load
window.addEventListener('load', () => {
    document.querySelectorAll('.gradient-text').forEach((el, index) => {
        el.style.animation = `none`;
    });
});

// Add ripple effect on click
document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(6, 182, 212, 0.8), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        animation: ripple 0.6s ease-out;
    `;
    document.body.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        from {
            width: 20px;
            height: 20px;
            opacity: 1;
        }
        to {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


// Enhanced scroll animations
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.stat-card, .problem-card, .solution-card, .package-card, .faq-item').forEach(el => {
    scrollObserver.observe(el);
});

// Add hover glow effect to cards
document.querySelectorAll('.stat-card, .problem-card, .solution-card, .package-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 30px rgba(6, 182, 212, 0.6), 0 0 60px rgba(168, 85, 247, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
    });
});

// Parallax text effect
document.querySelectorAll('.section-title, .section-subtitle').forEach(el => {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        const elementPosition = el.getBoundingClientRect().top + scrollPosition;
        const distance = scrollPosition - elementPosition;
        
        if (Math.abs(distance) < 500) {
            el.style.transform = `translateY(${distance * 0.5}px)`;
        }
    });
});

// Add floating animation to elements
document.querySelectorAll('.solution-icon, .guarantee-icon').forEach((icon, index) => {
    icon.style.animation = `float 3s ease-in-out ${index * 0.2}s infinite`;
});

// Enhanced button ripple effect
document.querySelectorAll('.cta-btn, .package-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.8), transparent);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Scroll reveal animations
const revealElements = document.querySelectorAll('.stat-card, .problem-card, .solution-card, .package-card, .faq-item');
const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    revealOnScroll.observe(el);
});

// Add text animation on scroll
document.querySelectorAll('.section-title').forEach(title => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInDown 0.8s ease-out forwards';
            }
        });
    });
    observer.observe(title);
});

// Enhanced mouse tracking for cards with tilt effect
document.querySelectorAll('.stat-card, .problem-card, .solution-card, .package-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});

// Add scroll-triggered counter animation - DISABLED
// const counters = document.querySelectorAll('.stat-number');
// let hasAnimated = false;

// window.addEventListener('scroll', () => {
//     const statsSection = document.getElementById('stats');
//     if (statsSection && !hasAnimated) {
//         const rect = statsSection.getBoundingClientRect();
//         if (rect.top < window.innerHeight) {
//             hasAnimated = true;
//             counters.forEach(counter => {
//                 const target = parseInt(counter.textContent);
//                 let current = 0;
//                 const increment = target / 50;
//                 
//                 const updateCounter = () => {
//                     current += increment;
//                     if (current < target) {
//                         counter.textContent = Math.floor(current) + (counter.textContent.includes('%') ? '%' : counter.textContent.includes('x') ? 'x' : counter.textContent.includes('+') ? '+' : '');
//                         requestAnimationFrame(updateCounter);
//                     } else {
//                         counter.textContent = counter.textContent;
//                     }
//                 };
//                 
//                 updateCounter();
//             });
//         }
//     }
// });

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add page load animation
window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.6s ease-out';
});

// Add keyboard navigation effects
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});
