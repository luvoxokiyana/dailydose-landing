(function () {
    // ---- SECTIONS DATA ----
    const sections = [{
        // 0: Hero
        headline: 'The Daily Dose',
        subhead: '',
        hero: true,
        body: `
            <div class="hero-desc">
                <span class="typewriter-text"></span>
                <span class="cursor-blink"></span>
            </div>
        `,
        cta: 'Share Your Ideas',
        ctaIcon: 'fa-pen-fancy',
        ctaLink: 'Explore the Movement'
    }, {
        // 1: Features
        headline: 'Unbiased Information, Open Knowledge, Human Understanding.',
        subhead: 'Journalism without censorship. Research without paywalls. Knowledge without AI hallucinations.',
        body: `
            <div class="feature-grid">
                <div class="item">
                    <h4>1. Report Without Reprisal</h4>
                    <p>Decentralized storage means your journalism can't be silenced by a single government or corporation. Publish truth, freely.</p>
                </div>
                <div class="item">
                    <h4>2. Science Belongs to Everyone</h4>
                    <p>Academic paywalls are immoral. Upload your research, thesis, or field notes. Anyone can read. Anyone can learn. No $40 PDF fees.</p>
                </div>
                <div class="item">
                    <h4>3. Human Intelligence Only</h4>
                    <p>AI is a tool, and cannot bear the responsibility of its actions. We ensure what you read was written by people who use AI as a tool, not AI who use people as copilots.</p>
                </div>
            </div>
        `,
        cta: 'Explore Features'
    }, {
        // 2: Our Story
        headline: 'Knowledge is a Human Right.',
        subhead: 'This is why we built it.',
        body: `
            <div class="story-section">
                <h4>The Problem</h4>
                <p>It is through education that freedom can exist. For decades, the most important research, groundbreaking ideas, and historic evidence have been locked behind restrictions, paywalls, and inaccessible language. With companies destroying books we can't afford to lose access. It's not just about knowledge, it's about freedom.</p>
            </div>
            <div class="story-section">
                <h4>Our Origin</h4>
                <p>Born in a bedroom at 11:00pm. Our founder realized that the information received was never a reflection of truth. It was always hidden behind dollar bills, grant committees, and governments. They asked: 'How can a person be of equal standing if they can't afford the next step? How can you select a government based on ability when they hide their truths by media censorship? How can we advance if only a select few know what's advancing and changing?'</p>
            </div>
            <div class="story-section">
                <h4>Our Mission</h4>
                <p>We built The Daily Dose to democratize knowledge. We believe that a 15-year-old student should be able to understand a climate change paper, and a journalist should be able to easily pull insights from a medical study. We are building the bridge between the ivory tower and the public square.</p>
            </div>
            <div class="story-section">
                <h4>Our Promise</h4>
                <p>To empower writers to share their knowledge without losing their credibility, and to empower readers to learn without needing a dictionary. Education is for everyone.</p>
            </div>
        `,
        cta: 'Read Our Story'
    }, {
        // 3: Covenant (FAQ)
        headline: 'Our Covenant with Readers and Writers.',
        subhead: 'The principles that guide everything we do.',
        body: `
            <div class="faq-item">
                <div class="question">In an age of noise, we are the signal.</div>
                <div class="answer">We cut through the chaos with clarity and purpose.</div>
            </div>
            <div class="faq-item">
                <div class="question">In an age of isolation, we are the community.</div>
                <div class="answer">Knowledge is built together, not alone. We connect thinkers across every boundary.</div>
            </div>
            <div class="faq-item">
                <div class="question">In an age of algorithms, we are the human.</div>
                <div class="answer">We will never replace you with a machine. Your voice matters.</div>
            </div>
            <div class="faq-item">
                <div class="question">We believe free speech is sacred.</div>
                <div class="answer">But we also believe malicious disinformation is not speech—it's harm. We moderate with transparency, not secret algorithms.</div>
            </div>
            <div class="faq-item">
                <div class="question">We will never sell your data.</div>
                <div class="answer">We will never use your writing to train AI without your explicit consent.</div>
            </div>
        `,
        cta: 'Have Questions?'
    }, {
        // 4: Join
        headline: 'The world needs your ideas.',
        subhead: 'Be part of the first wave of human-only knowledge sharing.',
        body: `
            <ul class="bullet-list">
                <li><strong>Early Access</strong> — Get the app before the general public.</li>
                <li><strong>Founders Discount</strong> — Free Today, Free Forever.</li>
                <li><strong>Be a Pioneer</strong> — Shape the future of open knowledge.</li>
            </ul>
            <div style="margin-top: 0.8rem; padding-left: 1.2rem; border-left: 2px solid var(--accent);">
                <p style="font-size: 0.95rem; color: var(--text-primary);">
                    <i class="fas fa-users" style="color: var(--accent); margin-right: 8px;"></i>
                    Join the community of researchers, journalists, and writers as we regain our freedom.
                </p>
            </div>
        `,
        cta: 'Download the App',
        cta2: 'Join the Waitlist'
    }];

    // ---- TYPEWRITER TEXT ----
    const typewriterLines = [
        'Journalism shouldn\'t be censored.',
        'Research shouldn\'t be hidden behind paywalls.',
        'AI shouldn\'t be the new human mind.'
    ];

    // ---- STATE ----
    let currentIndex = 0;
    let isTransitioning = false;
    let typewriterInterval = null;

    // ---- DOM REFS ----
    const heroContent = document.getElementById('heroContent');
    const stage = document.getElementById('heroStage');
    const navLinks = document.querySelectorAll('.nav-links a');
    const dots = document.querySelectorAll('.dot');
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('navLinks');
    const darkToggle = document.getElementById('darkToggle');
    const exitPopup = document.getElementById('exitPopup');
    const exitClose = document.getElementById('exitClose');
    const stickyCta = document.getElementById('stickyCta');

    // ---- TYPEWRITER EFFECT ----
    function startTypewriter() {
        const container = document.querySelector('.typewriter-text');
        if (!container) return;

        let lineIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentLine = typewriterLines[lineIndex];
            if (!currentLine) {
                if (lineIndex >= typewriterLines.length - 1) {
                    // stop after last line
                    return;
                }
                lineIndex++;
                charIndex = 0;
                isDeleting = false;
                setTimeout(type, 500);
                return;
            }

            if (isDeleting) {
                container.textContent = currentLine.substring(0, charIndex - 1);
                charIndex--;
                if (charIndex === 0) {
                    isDeleting = false;
                    lineIndex = (lineIndex + 1) % typewriterLines.length;
                    setTimeout(type, 400);
                } else {
                    setTimeout(type, 30);
                }
            } else {
                container.textContent = currentLine.substring(0, charIndex + 1);
                charIndex++;
                if (charIndex === currentLine.length) {
                    isDeleting = true;
                    setTimeout(type, 2500);
                } else {
                    setTimeout(type, 50 + Math.random() * 30);
                }
            }
        }

        setTimeout(type, 600);
    }

    // ---- RENDER ----
    function renderSection(index, animate = true) {
        const data = sections[index];
        if (!data) return;

        let html = '';

        if (data.hero) {
            html += `<h1>${data.headline} <span class="sub-title">(of almost everything)</span></h1>`;
        } else {
            html += `<h1>${data.headline}</h1>`;
        }

        if (data.subhead) {
            html += `<div class="subhead">${data.subhead}</div>`;
        }
        if (data.body) {
            html += `<div class="body-text">${data.body}</div>`;
        }

        html += `<div class="hero-cta">`;

        if (data.cta) {
            const icon = data.ctaIcon || 'fa-arrow-right';
            html += `<button class="cta-primary">${data.cta} <i class="fas ${icon}"></i></button>`;
        }

        if (data.ctaLink) {
            html += `<a href="#">${data.ctaLink}</a>`;
        }

        if (data.cta2) {
            html += `<button class="cta-primary cta-secondary">${data.cta2} <i class="fas fa-pen-fancy"></i></button>`;
        }

        html += `</div>`;

        if (animate) {
            heroContent.style.opacity = '0.3';
            heroContent.innerHTML = `
                <div class="loading-state">
                    <p><i class="fas fa-spinner fa-pulse"></i> loading content...</p>
                    <div class="loading-bar">
                        <span>▸ ${data.hero ? 'The Daily Dose' : data.headline.substring(0, 35)}...</span>
                    </div>
                </div>
            `;
            heroContent.style.opacity = '1';

            setTimeout(() => {
                heroContent.style.opacity = '0.6';
                setTimeout(() => {
                    heroContent.innerHTML = html;
                    heroContent.style.opacity = '1';

                    const h1 = heroContent.querySelector('h1');
                    if (h1) {
                        h1.innerHTML = h1.textContent + '<span class="type-cursor"></span>';
                        setTimeout(() => {
                            const cursor = h1.querySelector('.type-cursor');
                            if (cursor) cursor.style.display = 'none';
                        }, 1500);
                    }

                    // Start typewriter on hero
                    if (data.hero) {
                        startTypewriter();
                    }
                }, 250);
            }, 600);
        } else {
            heroContent.style.opacity = '0';
            setTimeout(() => {
                heroContent.innerHTML = html;
                heroContent.style.opacity = '1';
                if (sections[0].hero) {
                    setTimeout(startTypewriter, 400);
                }
            }, 150);
        }
    }

    // ---- UPDATE UI ----
    function updateUI(index) {
        // Nav links
        navLinks.forEach((link, i) => {
            link.classList.toggle('active', i === index);
        });

        // Dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        // Bottom nav
        bottomNavItems.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
    }

    // ---- NAVIGATE ----
    function goToSection(index, animate = true) {
        if (isTransitioning || index === currentIndex) return;
        if (index < 0 || index >= sections.length) return;

        isTransitioning = true;
        currentIndex = index;

        renderSection(currentIndex, animate);
        updateUI(currentIndex);

        // Close mobile nav
        navLinksContainer.classList.remove('open');
        hamburger.classList.remove('active');

        setTimeout(() => {
            isTransitioning = false;
        }, 1000);
    }

    // ---- WHEEL HANDLER ----
    function handleWheel(e) {
        e.preventDefault();
        if (isTransitioning) return;

        const delta = e.deltaY || e.detail || 0;
        const direction = delta > 0 ? 1 : -1;

        let newIndex = currentIndex + direction;
        if (newIndex < 0) newIndex = 0;
        if (newIndex >= sections.length) newIndex = sections.length - 1;

        if (newIndex === currentIndex) return;

        goToSection(newIndex);
    }

    // ---- TOUCH SWIPE ----
    let touchStartY = 0;
    let touchEndY = 0;

    stage.addEventListener('touchstart', function (e) {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    stage.addEventListener('touchend', function (e) {
        touchEndY = e.changedTouches[0].screenY;
        const diff = touchStartY - touchEndY;
        if (Math.abs(diff) > 50) {
            const direction = diff > 0 ? 1 : -1;
            let newIndex = currentIndex + direction;
            if (newIndex < 0) newIndex = 0;
            if (newIndex >= sections.length) newIndex = sections.length - 1;
            if (newIndex !== currentIndex) {
                goToSection(newIndex);
            }
        }
    }, { passive: true });

    // ---- EVENT LISTENERS ----
    // Nav links
    navLinks.forEach((link, idx) => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            goToSection(idx);
        });
    });

    // Dots
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', function () {
            goToSection(idx);
        });
    });

    // Bottom nav
    bottomNavItems.forEach((item, idx) => {
        item.addEventListener('click', function () {
            goToSection(idx);
        });
    });

    // Hamburger
    hamburger.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinksContainer.classList.toggle('open');
        // Show/hide CTA on mobile
        const cta = document.getElementById('navCta');
        cta.classList.toggle('mobile-visible');
    });

    // Keyboard
    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const delta = e.key === 'ArrowDown' ? 1 : -1;
            const fakeEvent = { deltaY: delta * 80, preventDefault: () => { } };
            handleWheel(fakeEvent);
        }
    });

    // ---- DARK MODE ----
    let darkMode = localStorage.getItem('darkMode') === 'true';

    function toggleDarkMode() {
        darkMode = !darkMode;
        document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
        darkToggle.innerHTML = darkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('darkMode', darkMode);
    }

    darkToggle.addEventListener('click', toggleDarkMode);

    // Init dark mode
    if (darkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    // ============================================================
    //  COOKIE POPUP — Using CookieManager
    // ============================================================

    // Initialize cookie consent system
    document.addEventListener('DOMContentLoaded', function () {
        CookieManager.init({
            delay: 1000,        // Show popup after 1 second
            debug: true         // Enable logging (set to false in production)
        });
    });



    // ---- STICKY CTA VISIBILITY ----
    // Show sticky CTA only when scrolled past hero
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                stickyCta.style.display = 'none';
            } else {
                stickyCta.style.display = 'block';
            }
        });
    }, { threshold: 0.5 });

    // Observe the hero content
    setTimeout(() => {
        const heroDesc = document.querySelector('.hero-desc');
        if (heroDesc) observer.observe(heroDesc);
    }, 500);

    // ---- INIT ----
    function init() {
        currentIndex = 0;
        renderSection(0, false);
        updateUI(0);
        // Show sticky CTA after hero section
        setTimeout(() => {
            const heroDesc = document.querySelector('.hero-desc');
            if (heroDesc) observer.observe(heroDesc);
        }, 1000);
    }

    init();
    stage.addEventListener('wheel', handleWheel, { passive: false });

})();