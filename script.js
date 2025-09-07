// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // Mobile Navigation Toggle
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    const mainNavbar = document.getElementById('mainNavbar');

    hamburgerBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
        // Prevent body scrolling when menu is open
        if (navLinks.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // Close mobile menu when clicking on a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            mainNavbar.classList.add('scrolled');
        } else {
            mainNavbar.classList.remove('scrolled');
        }
    });

    // Back to top button
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Login Modal
    const loginBtn = document.getElementById('loginBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    loginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modalOverlay.setAttribute('aria-hidden', 'false');
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    modalClose.addEventListener('click', function() {
        modalOverlay.setAttribute('aria-hidden', 'true');
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            modalOverlay.setAttribute('aria-hidden', 'true');
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Handle login form submission
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Add your login logic here
        alert('Login functionality would be implemented here');
    });

   // View All Courses button
const viewAllBtn = document.getElementById('viewAllCourses');

viewAllBtn.addEventListener('click', function() {
    // Find the hidden courses ONLY when the button is clicked
    const hiddenCourses = document.querySelectorAll('.course-card.hidden');
    hiddenCourses.forEach(course => {
        course.classList.remove('hidden');
    });
    this.style.display = 'none'; // Hide button after showing all courses
});

    // Animated counter for stats
    function animateCounter(element, target) {
        let current = 0;
        const duration = 2000;
        const increment = target / (duration / 16); // 16ms for 60fps
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }

    // Start counter animation when in viewport
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                statObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => {
        statObserver.observe(stat);
    });

    // GSAP Animations for various sections
    // Animate course cards on scroll
    gsap.utils.toArray('.course-card').forEach((card, i) => {
        gsap.fromTo(card, 
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                delay: i * 0.1
            }
        );
    });

    // Animate feature items in about section
    gsap.utils.toArray('.feature-item').forEach((item, i) => {
        gsap.fromTo(item,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                delay: i * 0.1
            }
        );
    });

    // Animate teacher cards
    gsap.utils.toArray('.teacher-card').forEach((card, i) => {
        gsap.fromTo(card,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                delay: i * 0.1
            }
        );
    });

    // Animate contact form
    gsap.fromTo('.contact-form',
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.contact-form',
                start: "top 80%",
                toggleActions: "play none none none"
            }
        }
    );

    // Animate newsletter elements
    gsap.fromTo('.newsletter-title',
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.newsletter-title',
                start: "top 80%",
                toggleActions: "play none none none"
            }
        }
    );

    gsap.fromTo('.newsletter-subtitle',
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.newsletter-subtitle',
                start: "top 80%",
                toggleActions: "play none none none"
            },
            delay: 0.2
        }
    );

    gsap.fromTo('.newsletter-form',
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.newsletter-form',
                start: "top 80%",
                toggleActions: "play none none none"
            },
            delay: 0.4
        }
    );

    // Testimonials functionality
    const testimonials = [
        {
            content: "EduSphere completely transformed my career. I went from a retail job to a full-stack developer position with a 200% salary increase!",
            author: "Vishal Agarwal",
            title: "Full Stack Web Development Graduate",
            avatar: "9.png"
        },
        {
            content: "The instructors are not just teachers but mentors who genuinely care about your success. The hands-on projects gave me the confidence to ace my job interviews.",
            author: "Neha Sharma",
            title: "Data Science & Machine Learning Graduate",
            avatar: "10.png"
        },
        {
            content: "I was skeptical about online learning, but EduSphere's interactive platform and supportive community made all the difference. I've recommended it to all my friends!",
            author: "Rohit Verma",
            title: "Digital Marketing Mastery Graduate",
            avatar: "11.png"
        },
        {
            content: "The career support team helped me polish my resume, prepare for interviews, and even connected me with hiring managers. I landed my dream job within 2 weeks of graduating!",
            author: "Lana Messi",
            title: "UI/UX Design Fundamentals Graduate",
            avatar: "12.png"
        }
    ];

    const testimonialRotator = document.getElementById('testimonialRotator');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    let currentTestimonial = 0;

    function createTestimonialCard(testimonial) {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.innerHTML = `
            <div class="testimonial-content">
                ${testimonial.content}
            </div>
            <div class="testimonial-author">
                <img src="${testimonial.avatar}" alt="${testimonial.author}" class="testimonial-avatar">
                <div class="testimonial-info">
                    <div class="testimonial-name">${testimonial.author}</div>
                    <div class="testimonial-title">${testimonial.title}</div>
                </div>
            </div>
        `;
        return card;
    }

    function showTestimonial(index) {
        testimonialRotator.innerHTML = '';
        const testimonialCard = createTestimonialCard(testimonials[index]);
        testimonialRotator.appendChild(testimonialCard);
        // Animate the testimonial card
        gsap.fromTo(testimonialCard,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            }
        );
    }

    // Initialize testimonials
    showTestimonial(currentTestimonial);

    // Testimonial navigation
    nextBtn.addEventListener('click', function() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    });

    prevBtn.addEventListener('click', function() {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentTestimonial);
    });

    // Auto-rotate testimonials every 8 seconds
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 8000);

    // Animate testimonials section when in viewport
    gsap.fromTo('.testimonial-rotator',
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.testimonial-rotator',
                start: "top 80%",
                toggleActions: "play none none none"
            }
        }
    );

    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Add your form submission logic here
        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };
        // Simulate form submission
        this.innerHTML = '<div style="text-align: center; padding: 40px;"><div class="lds-ellipsis"><div></div><div></div><div></div><div></div></div><p style="margin-top: 20px;">Sending your message...</p></div>';
        setTimeout(() => {
            this.innerHTML = '<div style="text-align: center; padding: 40px;"><div style="color: var(--success-color); font-size: 3rem; margin-bottom: 20px;"><i class="fas fa-check-circle"></i></div><h3>Thank You!</h3><p>Your message has been sent successfully. We will get back to you soon.</p></div>';
        }, 2000);
    });

    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail').value;
        // Simulate newsletter subscription
        this.innerHTML = '<div style="text-align: center; padding: 20px;"><div class="lds-ellipsis"><div></div><div></div><div></div><div></div></div><p style="margin-top: 20px; color: white;">Subscribing...</p></div>';
        setTimeout(() => {
            this.innerHTML = '<div style="text-align: center; padding: 20px;"><div style="color: white; font-size: 2rem; margin-bottom: 15px;"><i class="fas fa-check-circle"></i></div><p style="color: white;">Thank you for subscribing!</p></div>';
        }, 2000);
    });

    // Add loading animation
    const loadingAnimation = `
        <style>
            .lds-ellipsis {
                display: inline-block;
                position: relative;
                width: 80px;
                height: 20px;
                margin: 0 auto;
            }
            .lds-ellipsis div {
                position: absolute;
                top: 50%;
                width: 13px;
                height: 13px;
                border-radius: 50%;
                background: var(--primary-color);
                animation-timing-function: cubic-bezier(0, 1, 1, 0);
                transform: translateY(-50%);
            }
            .lds-ellipsis div:nth-child(1) {
                left: 8px;
                animation: lds-ellipsis1 0.6s infinite;
            }
            .lds-ellipsis div:nth-child(2) {
                left: 8px;
                animation: lds-ellipsis2 0.6s infinite;
            }
            .lds-ellipsis div:nth-child(3) {
                left: 32px;
                animation: lds-ellipsis2 0.6s infinite;
            }
            .lds-ellipsis div:nth-child(4) {
                left: 56px;
                animation: lds-ellipsis3 0.6s infinite;
            }
            @keyframes lds-ellipsis1 {
                0% {
                    transform: scale(0) translateY(-50%);
                }
                100% {
                    transform: scale(1) translateY(-50%);
                }
            }
            @keyframes lds-ellipsis3 {
                0% {
                    transform: scale(1) translateY(-50%);
                }
            }
            @keyframes lds-ellipsis2 {
                0% {
                    transform: translate(0, -50%);
                }
                100% {
                    transform: translate(24px, -50%);
                }
            }
        </style>
    `;
    document.head.insertAdjacentHTML('beforeend', loadingAnimation);

    // --- ENHANCED CARD HOVER EFFECT (CarHub Style) ---
    // Apply to Course Cards
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                y: -10, // Lift up by 10px
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                duration: 0.3,
                ease: "power2.out"
            });
            // Scale the image inside the card
            const img = this.querySelector('.course-img img');
            if (img) {
                gsap.to(img, {
                    scale: 1.1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                y: 0,
                boxShadow: 'var(--shadow-sm)', // Revert to original shadow
                duration: 0.3,
                ease: "power2.out"
            });
            const img = this.querySelector('.course-img img');
            if (img) {
                gsap.to(img, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
    });

    // Apply to Teacher Cards
    const teacherCards = document.querySelectorAll('.teacher-card');
    teacherCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                y: -10,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                duration: 0.3,
                ease: "power2.out"
            });
            const img = this.querySelector('.teacher-img img');
            if (img) {
                gsap.to(img, {
                    scale: 1.1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                y: 0,
                boxShadow: 'var(--shadow-sm)',
                duration: 0.3,
                ease: "power2.out"
            });
            const img = this.querySelector('.teacher-img img');
            if (img) {
                gsap.to(img, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
    });

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add parallax effect to hero section
    gsap.to('.hero::before', {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
            trigger: '.hero',
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Add floating animation to particles
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, i) => {
        // Randomize animation properties
        const duration = 3 + Math.random() * 4;
        const delay = Math.random() * 2;
        const xAmount = 20 + Math.random() * 30;
        const yAmount = 20 + Math.random() * 30;
        gsap.to(particle, {
            x: xAmount * (Math.random() > 0.5 ? 1 : -1),
            y: yAmount * (Math.random() > 0.5 ? 1 : -1),
            rotation: 360,
            duration: duration,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: delay
        });
    });

    // --- ACTIVE NAVIGATION LINK HIGHLIGHTING ON SCROLL ---
    function updateActiveNav() {
        // Get all sections with an ID (these are your page sections)
        const sections = document.querySelectorAll('section[id]');
        // Get all navigation links
        const navLinks = document.querySelectorAll('.nav-links a, #mobile-menu .nav-link');
        // Loop through sections to find the one currently in view
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // If the top of the section is above the middle of the viewport, it's considered "active"
            if (window.scrollY >= (sectionTop - window.innerHeight / 2) && window.scrollY < (sectionTop + sectionHeight - window.innerHeight / 2)) {
                currentSectionId = section.getAttribute('id');
            }
        });
        // Remove 'active' class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        // Add 'active' class to the link that matches the current section
        if (currentSectionId) {
            const activeLink = document.querySelector(`.nav-links a[href="#${currentSectionId}"], #mobile-menu .nav-link[href="#${currentSectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    }
    // Call the function on page load to set the initial state
    updateActiveNav();
    // Call the function whenever the user scrolls
    window.addEventListener('scroll', updateActiveNav);
    // Also call it when a nav link is clicked, to ensure it updates immediately
    document.querySelectorAll('.nav-links a, #mobile-menu .nav-link').forEach(link => {
        link.addEventListener('click', function() {
            // A small delay ensures the scroll has settled before updating
            setTimeout(updateActiveNav, 100);
        });
    });

    // --- INITIALIZE AOS (Animate On Scroll) ---
    // This must be called after the DOM is fully loaded.
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true, // Animation happens only once
        mirror: false
    });

    console.log('EduSphere website loaded with animations!');
});