/* ========================================
   NATURE/ORGANIC PORTFOLIO - JAVASCRIPT
   ======================================== */

// --- Data ---
const projectsData = [
    {
        id: 1,
        title: "Forest Watch",
        category: "Web App",
        description: "A real-time environmental monitoring dashboard for forest conservation organizations. Tracks deforestation alerts, biodiversity metrics, and climate impact data.",
        tech: ["React", "TypeScript", "Mapbox GL", "D3.js", "Node.js", "PostgreSQL"],
        image: null,
        links: [
            { text: "Live Demo", url: "#", type: "external" },
            { text: "Source Code", url: "#", type: "github" }
        ],
        filter: "web"
    },
    {
        id: 2,
        title: "Seedling",
        category: "Mobile App",
        description: "Plant care companion app with AR-powered plant identification, personalized watering schedules, and a community of plant parents sharing growth journeys.",
        tech: ["React Native", "Expo", "TensorFlow Lite", "Firebase", "ARCore"],
        image: null,
        links: [
            { text: "App Store", url: "#", type: "external" },
            { text: "Case Study", url: "#", type: "case-study" }
        ],
        filter: "mobile"
    },
    {
        id: 3,
        title: "Terra Design System",
        category: "Design System",
        description: "A nature-inspired design system with 200+ components, organic color tokens, and accessibility-first patterns. Used by 12+ product teams.",
        tech: ["Figma", "Storybook", "React", "TypeScript", "CSS Variables", "Design Tokens"],
        image: null,
        links: [
            { text: "Documentation", url: "#", type: "external" },
            { text: "Figma File", url: "#", type: "figma" }
        ],
        filter: "design"
    },
    {
        id: 4,
        title: "EcoMarket",
        category: "Web App",
        description: "Sustainable marketplace connecting local organic farmers with conscious consumers. Features carbon footprint tracking and seasonal produce calendars.",
        tech: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "Tailwind CSS", "Vercel"],
        image: null,
        links: [
            { text: "Live Site", url: "#", type: "external" },
            { text: "GitHub", url: "#", type: "github" }
        ],
        filter: "web"
    },
    {
        id: 5,
        title: "Rooted Journal",
        category: "Mobile App",
        description: "Mindfulness journaling app with nature-inspired prompts, mood tracking through weather metaphors, and guided forest bathing audio sessions.",
        tech: ["SwiftUI", "Core Data", "AVFoundation", "HealthKit", "Widgets"],
        image: null,
        links: [
            { text: "TestFlight", url: "#", type: "external" },
            { text: "Design Process", url: "#", type: "case-study" }
        ],
        filter: "mobile"
    },
    {
        id: 6,
        title: "Canopy Components",
        category: "Design System",
        description: "Open-source React component library with organic animations, reduced-motion support, and tree-shakeable architecture. 3.2k+ GitHub stars.",
        tech: ["React", "TypeScript", "Framer Motion", "Vitest", "Changesets", "npm"],
        image: null,
        links: [
            { text: "npm Package", url: "#", type: "external" },
            { text: "Source Code", url: "#", type: "github" }
        ],
        filter: "design"
    }
];

const skillsData = {
    frontend: [
        { name: "React / Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Vue.js / Nuxt", level: 80 },
        { name: "Tailwind CSS", level: 92 },
        { name: "Framer Motion", level: 85 },
        { name: "D3.js / Data Viz", level: 75 },
        { name: "WebGL / Three.js", level: 65 },
        { name: "Accessibility (WCAG)", level: 90 }
    ],
    backend: [
        { name: "Node.js / Express", level: 88 },
        { name: "PostgreSQL / Prisma", level: 85 },
        { name: "GraphQL / Apollo", level: 80 },
        { name: "Firebase / Supabase", level: 82 },
        { name: "Docker / Kubernetes", level: 70 },
        { name: "Python / FastAPI", level: 65 }
    ],
    tools: [
        { name: "Git / GitHub", level: 95 },
        { name: "Figma / Design Systems", level: 90 },
        { name: "VS Code / Debugging", level: 92 },
        { name: "CI/CD (GitHub Actions)", level: 85 },
        { name: "Testing (Vitest, Playwright)", level: 80 },
        { name: "Performance (Lighthouse)", level: 82 },
        { name: "SEO / Core Web Vitals", level: 78 }
    ],
    soft: [
        { name: "Technical Communication", level: 92 },
        { name: "Code Review & Mentoring", level: 88 },
        { name: "Agile / Scrum", level: 85 },
        { name: "Problem Solving", level: 90 },
        { name: "Continuous Learning", level: 95 }
    ]
};

const timelineData = [
    {
        date: "2024 — Present",
        role: "Senior Frontend Developer",
        company: "GreenTech Solutions",
        description: "Leading the frontend architecture for a climate data visualization platform. Mentoring 4 developers, establishing design system governance, and improving Core Web Vitals by 40%."
    },
    {
        date: "2022 — 2024",
        role: "Full Stack Developer",
        company: "Organic Digital Agency",
        description: "Built 15+ client projects ranging from e-commerce to SaaS dashboards. Introduced component-driven development, reduced bundle sizes by 35%, and championed accessibility standards."
    },
    {
        date: "2021 — 2022",
        role: "Frontend Developer",
        company: "NatureTech Startup",
        description: "Developed the consumer-facing web app for a plant identification platform. Collaborated with ML engineers to integrate TensorFlow.js models. Grew user base from 0 to 50k MAU."
    },
    {
        date: "2020 — 2021",
        role: "Junior Developer",
        company: "Freelance & Open Source",
        description: "Contributed to 20+ open source projects. Built custom WordPress themes and Shopify stores for local businesses. Completed Google UX Design Certificate."
    }
];

const blogData = [
    {
        id: 1,
        title: "Growing a Design System: Lessons from Nature",
        category: "Design Systems",
        date: "March 15, 2025",
        excerpt: "How organic growth patterns inspired our component architecture, token structure, and governance model. Plus practical tips for scaling without chaos.",
        readTime: "8 min read"
    },
    {
        id: 2,
        title: "Accessible Animation: Respecting Reduced Motion",
        category: "Accessibility",
        date: "February 28, 2025",
        excerpt: "A deep dive into prefers-reduced-motion, creating meaningful fallback experiences, and building animations that enhance rather than hinder usability.",
        readTime: "6 min read"
    },
    {
        id: 3,
        title: "Sustainable Web Development: A Practical Guide",
        category: "Performance",
        date: "January 20, 2025",
        excerpt: "Measuring and reducing your website's carbon footprint. From green hosting to efficient code patterns, small changes that compound into real impact.",
        readTime: "10 min read"
    },
    {
        id: 4,
        title: "Type-Safe Forms with Zod and React Hook Form",
        category: "TypeScript",
        date: "December 10, 2024",
        excerpt: "End-to-end type safety for forms without the boilerplate. Schema validation, inferred types, and a reusable form component pattern.",
        readTime: "7 min read"
    },
    {
        id: 5,
        title: "Building a Plant Identification App with TensorFlow.js",
        category: "Machine Learning",
        date: "November 5, 2024",
        excerpt: "From model optimization to on-device inference. Challenges of running ML in the browser and how we achieved 94% accuracy at 60fps.",
        readTime: "12 min read"
    },
    {
        id: 6,
        title: "The Art of Code Review: Growing Together",
        category: "Team Culture",
        date: "October 18, 2024",
        excerpt: "Transforming code reviews from gatekeeping to mentorship. Frameworks for constructive feedback, knowledge sharing, and team growth.",
        readTime: "5 min read"
    }
];

const testimonialsData = [
    {
        id: 1,
        name: "Sarah Chen",
        role: "CTO at GreenTech Solutions",
        avatar: "SC",
        rating: 5,
        text: "Alex has an incredible ability to translate complex requirements into elegant, maintainable code. Their work on our design system has become the foundation for all our products. Beyond technical skills, they genuinely care about the team's growth."
    },
    {
        id: 2,
        name: "Marcus Johnson",
        role: "Founder at Organic Digital",
        avatar: "MJ",
        rating: 5,
        text: "Working with Alex was a breath of fresh air. They brought structure to our chaotic codebase, introduced modern practices, and delivered features ahead of schedule. The accessibility improvements alone were worth the engagement."
    },
    {
        id: 3,
        name: "Dr. Emily Rodriguez",
        role: "Research Lead at NatureTech",
        avatar: "ER",
        rating: 5,
        text: "Alex bridged the gap between our ML research and production beautifully. They optimized our TensorFlow.js models for mobile, reducing inference time by 60%. A rare developer who understands both UX and ML constraints."
    },
    {
        id: 4,
        name: "James Park",
        role: "Product Manager at EcoMarket",
        avatar: "JP",
        rating: 5,
        text: "The most thoughtful developer I've worked with. Alex asks 'why' before 'how', catches edge cases before they ship, and writes documentation that future maintainers actually read. They elevate everyone around them."
    }
];

// --- Utility Functions ---
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

function createElement(html) {
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    return template.content.firstElementChild;
}

function debounce(fn, delay) {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}

function throttle(fn, limit) {
    let inThrottle;
    return (...args) => {
        if (!inThrottle) {
            fn(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// --- Particle System ---
function initParticles() {
    const container = $('#particles');
    if (!container) return;

    const particleCount = window.innerWidth < 768 ? 15 : 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.animationDuration = `${10 + Math.random() * 10}s`;
        const size = 2 + Math.random() * 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        const colors = ['var(--color-moss)', 'var(--color-sage)', 'var(--color-terracotta)', 'var(--color-petal)'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.opacity = '0';
        container.appendChild(particle);
    }
}

// --- Scroll Progress ---
function initScrollProgress() {
    const progress = $('#scrollProgress');
    if (!progress) return;

    const updateProgress = throttle(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progressPercent = scrollTop / docHeight;
        progress.style.transform = `scaleX(${progressPercent})`;
    }, 16);

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

// --- Navigation ---
function initNavigation() {
    const nav = $('#nav');
    const navToggle = $('#navToggle');
    const navLinks = $('#navLinks');
    const links = $$('.nav-link', navLinks);

    // Mobile menu toggle
    navToggle?.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !expanded);
        navLinks.classList.toggle('active');
        document.body.style.overflow = expanded ? '' : 'hidden';
    });

    // Close menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Active link on scroll
    const sections = $$('section[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
            }
        });
    }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });

    sections.forEach(s => observer.observe(s));

    // Nav background on scroll
    const handleNavScroll = throttle(() => {
        nav.style.boxShadow = window.scrollY > 20 ? 'var(--shadow-md)' : 'none';
    }, 50);
    window.addEventListener('scroll', handleNavScroll, { passive: true });
}

// --- Hero Stats Counter ---
function initStatCounters() {
    const stats = $$('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(s => observer.observe(s));
}

function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();
    const startValue = 0;

    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startValue + (target - startValue) * eased);
        el.textContent = current.toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// --- Projects Filter & Render ---
function initProjects() {
    const grid = $('#projectsGrid');
    const filterBtns = $$('.filter-btn');
    let currentFilter = 'all';

    function renderProjects(filter = 'all') {
        currentFilter = filter;
        const filtered = filter === 'all'
            ? projectsData
            : projectsData.filter(p => p.filter === filter);

        grid.innerHTML = '';
        filtered.forEach((project, index) => {
            const card = createProjectCard(project);
            card.style.animationDelay = `${index * 100}ms`;
            grid.appendChild(card);
        });

        // Animate in
        requestAnimationFrame(() => {
            $$('.project-card', grid).forEach((card, i) => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        });
    }

    function createProjectCard(project) {
        const techTags = project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');
        const githubPath = 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22';
        const externalPaths = '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>';

        const links = project.links.map(l => {
            const path = l.type === 'github' ? githubPath : externalPaths;
            return `<a href="${l.url}" class="project-link" target="${l.type === 'external' ? '_blank' : '_self'}" rel="${l.type === 'external' ? 'noopener noreferrer' : ''}">
                ${l.text}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="${path}"/>
                </svg>
            </a>`;
        }).join('');

        return createElement(`
            <article class="project-card" data-filter="${project.filter}" style="opacity: 0; transform: translateY(20px);">
                <div class="project-image">
                    <div class="project-placeholder" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <rect x="3" y="3" width="18" height="18" rx="2"/>
                            <circle cx="8.5" cy="8.5" r="1.5"/>
                            <path d="M21 15l-5-5L5 17"/>
                        </svg>
                    </div>
                </div>
                <div class="project-content">
                    <span class="project-category">${project.category}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">${techTags}</div>
                    <div class="project-links">${links}</div>
                </div>
            </article>
        `);
    }

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            renderProjects(btn.dataset.filter);
        });
    });

    renderProjects();
}

// --- Skills Render & Animation ---
function initSkills() {
    const containers = {
        frontend: $('#frontendSkills'),
        backend: $('#backendSkills'),
        tools: $('#toolsSkills'),
        soft: $('#softSkills')
    };

    Object.entries(skillsData).forEach(([category, skills]) => {
        const container = containers[category];
        if (!container) return;

        skills.forEach((skill, index) => {
            const plant = createElement(`
                <div class="skill-plant" style="opacity: 0; transform: translateX(-20px); transition-delay: ${index * 80}ms;">
                    <div class="plant-visual" aria-hidden="true">
                        <div class="plant-stem"></div>
                        <div class="plant-leaves">
                            <div class="plant-leaf"></div>
                            <div class="plant-leaf"></div>
                            <div class="plant-leaf"></div>
                        </div>
                        <div class="plant-flower"></div>
                    </div>
                    <div class="skill-info">
                        <div class="skill-name">${skill.name}</div>
                        <div class="skill-level">
                            <div class="skill-bar" data-level="${skill.level}"></div>
                        </div>
                    </div>
                </div>
            `);
            container.appendChild(plant);
        });
    });

    // Animate on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const plants = $$('.skill-plant', entry.target);
                plants.forEach((plant, i) => {
                    plant.style.opacity = '1';
                    plant.style.transform = 'translateX(0)';
                    const bar = $('.skill-bar', plant);
                    if (bar) {
                        setTimeout(() => {
                            bar.style.width = `${bar.dataset.level}%`;
                        }, 300 + i * 80);
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    Object.values(containers).forEach(c => c && observer.observe(c));
}

// --- Timeline Render ---
function initTimeline() {
    const container = $('#timeline');
    if (!container) return;

    timelineData.forEach((item, index) => {
        const el = createElement(`
            <div class="timeline-item" style="opacity: 0; transform: translateX(${index % 2 === 0 ? '-30px' : '30px'});">
                <div class="timeline-marker" aria-hidden="true"></div>
                <div class="timeline-content">
                    <div class="timeline-date">${item.date}</div>
                    <h3 class="timeline-role">${item.role}</h3>
                    <p class="timeline-company">${item.company}</p>
                    <p class="timeline-description">${item.description}</p>
                </div>
            </div>
        `);
        container.appendChild(el);
    });

    // Animate on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    $$('.timeline-item', container).forEach(el => observer.observe(el));
}

// --- Blog Render ---
function initBlog() {
    const grid = $('#blogGrid');
    if (!grid) return;

    blogData.forEach((post, index) => {
        const card = createElement(`
            <article class="blog-card" style="opacity: 0; transform: translateY(20px); transition-delay: ${index * 100}ms;">
                <div class="blog-image">
                    <div class="blog-placeholder" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                        </svg>
                    </div>
                </div>
                <div class="blog-content">
                    <div class="blog-meta">
                        <span class="blog-category">${post.category}</span>
                        <time>${post.date}</time>
                        <span>${post.readTime}</span>
                    </div>
                    <h3 class="blog-title">${post.title}</h3>
                    <p class="blog-excerpt">${post.excerpt}</p>
                    <a href="#" class="blog-link">
                        Read more
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                    </a>
                </div>
            </article>
        `);
        grid.appendChild(card);
    });

    // Animate on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = $$('.blog-card', entry.target);
                cards.forEach(card => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    observer.observe(grid);
}

// --- Testimonials Carousel ---
function initTestimonials() {
    const carousel = $('#testimonialsCarousel');
    const controls = $('#carouselControls');
    if (!carousel || !controls) return;

    let currentIndex = 0;
    const cardsPerView = window.innerWidth >= 768 ? 2 : 1;
    const totalCards = testimonialsData.length;
    const maxIndex = Math.ceil(totalCards / cardsPerView) - 1;

    function renderTestimonials() {
        carousel.innerHTML = '';
        testimonialsData.forEach((t, i) => {
            const stars = '★'.repeat(t.rating);
            const card = createElement(`
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <div class="testimonial-avatar">${t.avatar}</div>
                        <div class="testimonial-author">
                            <h4>${t.name}</h4>
                            <p>${t.role}</p>
                        </div>
                    </div>
                    <div class="testimonial-rating" aria-label="${t.rating} out of 5 stars">${stars}</div>
                    <p class="testimonial-text">"${t.text}"</p>
                </div>
            `);
            carousel.appendChild(card);
        });
        updateControls();
    }

    function updateControls() {
        controls.innerHTML = `
            <button class="carousel-btn" id="prevBtn" aria-label="Previous testimonial" ${currentIndex === 0 ? 'disabled' : ''}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div class="carousel-dots" role="tablist" aria-label="Testimonial navigation">
                ${Array.from({ length: maxIndex + 1 }, (_, i) =>
                    `<button class="carousel-dot ${i === currentIndex ? 'active' : ''}" role="tab" aria-selected="${i === currentIndex}" aria-label="Go to testimonial ${i + 1}" data-index="${i}"></button>`
                ).join('')}
            </div>
            <button class="carousel-btn" id="nextBtn" aria-label="Next testimonial" ${currentIndex === maxIndex ? 'disabled' : ''}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
            </button>
        `;

        $('#prevBtn')?.addEventListener('click', () => navigate(-1));
        $('#nextBtn')?.addEventListener('click', () => navigate(1));
        $$('.carousel-dot', controls).forEach(dot => {
            dot.addEventListener('click', () => goTo(parseInt(dot.dataset.index)));
        });
    }

    function navigate(direction) {
        const newIndex = Math.max(0, Math.min(maxIndex, currentIndex + direction));
        goTo(newIndex);
    }

    function goTo(index) {
        currentIndex = index;
        const cardWidth = carousel.querySelector('.testimonial-card')?.offsetWidth || 300;
        const gap = 24; // var(--space-lg) in px
        const scrollAmount = index * (cardWidth + gap) * cardsPerView;
        carousel.scrollTo({ left: scrollAmount, behavior: 'smooth' });
        updateControls();
    }

    // Keyboard navigation
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') navigate(-1);
        if (e.key === 'ArrowRight') navigate(1);
    });

    // Touch swipe
    let touchStartX = 0;
    carousel.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) navigate(diff > 0 ? 1 : -1);
    }, { passive: true });

    // Auto-scroll pause on hover
    let autoScrollTimer;
    function startAutoScroll() {
        autoScrollTimer = setInterval(() => {
            if (currentIndex >= maxIndex) currentIndex = -1;
            navigate(1);
        }, 5000);
    }
    function stopAutoScroll() { clearInterval(autoScrollTimer); }

    carousel.addEventListener('mouseenter', stopAutoScroll);
    carousel.addEventListener('mouseleave', startAutoScroll);
    carousel.addEventListener('focusin', stopAutoScroll);
    carousel.addEventListener('focusout', startAutoScroll);

    renderTestimonials();
    startAutoScroll();

    // Handle resize
    window.addEventListener('resize', debounce(() => {
        const newCardsPerView = window.innerWidth >= 768 ? 2 : 1;
        if (newCardsPerView !== cardsPerView) {
            // Re-render would be needed for exact layout, but we'll just update maxIndex
            // For simplicity, we'll just re-render
            renderTestimonials();
        }
    }, 250));
}

// --- Contact Form ---
function initContactForm() {
    const form = $('#contactForm');
    const success = $('#formSuccess');
    if (!form) return;

    const validators = {
        name: (v) => v.trim().length >= 2 || 'Name must be at least 2 characters',
        email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email',
        subject: (v) => v !== '' || 'Please select a subject',
        message: (v) => v.trim().length >= 10 || 'Message must be at least 10 characters'
    };

    function showError(input, message) {
        const group = input.closest('.form-group');
        const errorEl = $('.form-error', group);
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = message;
    }

    function clearError(input) {
        const group = input.closest('.form-group');
        const errorEl = $('.form-error', group);
        input.classList.remove('error');
        input.removeAttribute('aria-invalid');
        if (errorEl) errorEl.textContent = '';
    }

    // Real-time validation
    $$('input, select, textarea', form).forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) validateField(input);
        });
    });

    function validateField(input) {
        const validator = validators[input.name];
        if (!validator) return true;
        const result = validator(input.value);
        if (result === true) {
            clearError(input);
            return true;
        } else {
            showError(input, result);
            return false;
        }
    }

    function validateForm() {
        let valid = true;
        $$('input, select, textarea', form).forEach(input => {
            if (!validateField(input)) valid = false;
        });
        return valid;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const submitBtn = $('.btn-submit', form);
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate API call
        await new Promise(r => setTimeout(r, 1500));

        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        form.reset();
        success.textContent = 'Thank you! Your message has been sent. I\'ll get back to you within 24 hours.';
        success.classList.add('show');

        setTimeout(() => success.classList.remove('show'), 6000);
    });
}

// --- Back to Top ---
function initBackToTop() {
    const btn = $('#backToTop');
    if (!btn) return;

    const toggle = throttle(() => {
        btn.classList.toggle('visible', window.scrollY > 300);
    }, 100);

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- Intersection Observer for Section Animations ---
function initSectionAnimations() {
    const animatedElements = $$('.section-header, .about-image, .about-content, .contact-info, .contact-form');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// --- Smooth Scroll for Anchor Links ---
function initSmoothScroll() {
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;

        const href = link.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const navHeight = $('#nav')?.offsetHeight || 0;
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            target.focus({ preventScroll: true });
        }
    });
}

// --- Reduced Motion Check ---
function checkReducedMotion() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReduced.matches) {
        document.documentElement.style.setProperty('--transition-base', '0.01ms');
        document.documentElement.style.setProperty('--transition-slow', '0.01ms');
        document.documentElement.style.setProperty('--transition-bounce', '0.01ms');
    }
}

// --- Initialize Everything ---
function init() {
    checkReducedMotion();
    initParticles();
    initScrollProgress();
    initNavigation();
    initStatCounters();
    initProjects();
    initSkills();
    initTimeline();
    initBlog();
    initTestimonials();
    initContactForm();
    initBackToTop();
    initSectionAnimations();
    initSmoothScroll();

    // Add loaded class for any entrance animations
    document.body.classList.add('loaded');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for potential module usage
window.Portfolio = {
    projectsData,
    skillsData,
    timelineData,
    blogData,
    testimonialsData
};
document.addEventListener("contextmenu", function(e) {
    e.preventDefault();
});
