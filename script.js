/* ============================================
   Vandish Shah Portfolio - Interactive JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initTypingEffect();
    initScrollAnimations();
    initSkillBars();
    initParticles();
});

/* ============================================
   Navigation
   ============================================ */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect for navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }

    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }

            // Handle external links (login/register pages)
            if (href && href.startsWith('http')) {
                return; // Let browser handle external links
            }
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const navHeight = navbar.offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const navHeight = navbar.offsetHeight;
            
            if (scrollY >= (sectionTop - navHeight - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ============================================
   Typing Effect
   ============================================ */
function initTypingEffect() {
    const typedTextElement = document.querySelector('.typed-text');
    
    if (!typedTextElement) return;

    const phrases = [
        'Building Tomorrow\'s Solutions with Today\'s Technology',
        'Creative Developer',
        'Data Enthusiast',
        'Problem Solver'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 50;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typedTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 30;
        } else {
            typedTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 50;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pause before next word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing effect
    setTimeout(type, 1000);
}

/* ============================================
   Scroll Animations
   ============================================ */
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.about-card, .skill-category, .hobby-card, .skill-icon-box');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const revealPoint = 150;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('reveal');
                element.classList.add('active');
            }
        });
    };

    // Initial check
    revealOnScroll();

    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);
}

/* ============================================
   Skill Bars Animation
   ============================================ */
function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    const animateSkills = () => {
        skillItems.forEach(item => {
            const skillProgress = item.querySelector('.skill-progress');
            const skillValue = item.getAttribute('data-skill');
            
            if (skillProgress && skillValue) {
                const rect = item.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                
                // When skill item is in viewport
                if (rect.top < windowHeight - 100) {
                    setTimeout(() => {
                        skillProgress.style.width = skillValue + '%';
                    }, 200);
                }
            }
        });
    };

    // Initial check
    animateSkills();

    // Check on scroll
    window.addEventListener('scroll', animateSkills);
}

/* ============================================
   Particles Effect
   ============================================ */
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    
    if (!particlesContainer) return;

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random color
        const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a855f7'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // Random animation duration
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 5) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

/* ============================================
   Form Validation (for Login/Register pages)
   ============================================ */
function validateForm(formId) {
    const form = document.getElementById(formId);
    
    if (!form) return;

    const inputs = form.querySelectorAll('input[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });
        
        input.addEventListener('input', () => {
            const formGroup = input.closest('.form-group');
            formGroup.classList.remove('error', 'success');
        });
    });

    form.addEventListener('submit', (e) => {
        let isValid = true;
        
        inputs.forEach(input => {
            if (!validateInput(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            e.preventDefault();
        }
    });
}

function validateInput(input) {
    const formGroup = input.closest('.form-group');
    const value = input.value.trim();
    let isValid = true;

    // Remove existing classes
    formGroup.classList.remove('error', 'success');

    // Check required
    if (input.hasAttribute('required') && !value) {
        isValid = false;
    }

    // Email validation
    if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
        }
    }

    // Password validation
    if (input.type === 'password' && value) {
        if (input.id === 'password' && value.length < 6) {
            isValid = false;
        }
    }

    // Confirm password (for register)
    if (input.id === 'confirmPassword') {
        const password = document.getElementById('password');
        if (password && value !== password.value) {
            isValid = false;
        }
    }

    if (isValid && value) {
        formGroup.classList.add('success');
    } else if (!isValid) {
        formGroup.classList.add('error');
    }

    return isValid;
}

/* ============================================
   Password Visibility Toggle
   ============================================ */
function initPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.password-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const input = button.parentElement.querySelector('input');
            const icon = button.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

// Initialize form validation if on auth page
if (document.querySelector('.auth-page')) {
    document.addEventListener('DOMContentLoaded', () => {
        validateForm('authForm');
        initPasswordToggle();
    });
}

/* ============================================
   Login/Logout Functionality
   ============================================ */
function initAuth() {
    updateAuthButton();
    loadProfilePhoto();
}

// Update login/logout button in navigation
function updateAuthButton() {
    const authLink = document.getElementById('authLink');
    if (!authLink) return;
    
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userEmail = localStorage.getItem('userEmail') || '';
    
    if (isLoggedIn) {
        authLink.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
        authLink.href = 'logout.html';
        authLink.classList.add('logged-in');
    } else {
        authLink.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';
        authLink.href = 'login.html';
        authLink.classList.remove('logged-in');
    }
}

// Load profile photo to about section
function loadProfilePhoto() {
    const profileImage = document.querySelector('.about-image img');
    if (!profileImage) return;
    
    const config = window.portfolioConfig || {};
    const imageSrc = config.profileImage || 'Vandish.jpeg';
    
    profileImage.src = imageSrc;
    profileImage.alt = config.name || 'Vandish Shah';
    
    profileImage.onerror = function() {
        this.style.display = 'none';
        const iconContainer = this.parentElement;
        if (iconContainer) {
            iconContainer.innerHTML = '<i class="fas fa-user"></i>';
        }
    };
}

// Handle login
function handleLogin(email, password) {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userName', email.split('@')[0]);
    return true;
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    window.location.href = 'index.html';
}

// Initialize auth on index page
if (document.getElementById('navbar')) {
    document.addEventListener('DOMContentLoaded', initAuth);
}

// Handle login form
const loginForm = document.getElementById('authForm');
if (loginForm && document.querySelector('.auth-page')) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        if (handleLogin(email, password)) {
            window.location.href = 'index.html';
        }
    });
}

// Handle logout button
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        handleLogout();
    });
}
