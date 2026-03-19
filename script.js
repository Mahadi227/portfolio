/* ============================================================
   FAYCAL SAM — PORTFOLIO JAVASCRIPT
   Features:
   - Sticky nav with scroll detection
   - Mobile menu toggle
   - Active nav link on scroll
   - Dark / Light theme toggle
   - Typing animation (hero)
   - Scroll reveal (fade-in)
   - Project filtering
   - Skill bar animation
   - Contact form validation
   - Scroll-to-top button
   - Dynamic year in footer
============================================================ */

/* ── DOM Ready ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Footer year ───────────────────────────────────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── 2. Sticky Nav ────────────────────────────────────────
  const navHeader = document.getElementById('nav-header');

  function handleNavScroll() {
    if (window.scrollY > 20) {
      navHeader.classList.add('scrolled');
    } else {
      navHeader.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run once on load

  // ── 3. Mobile Menu Toggle ────────────────────────────────
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    // Prevent body scroll when menu is open
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── 4. Active Nav Link on Scroll ─────────────────────────
  const sections   = document.querySelectorAll('section[id]');
  const links      = document.querySelectorAll('.nav-link');
  const NAV_OFFSET = 100;

  function setActiveLink() {
    let currentSection = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - NAV_OFFSET;
      if (window.scrollY >= top) currentSection = sec.getAttribute('id');
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  // ── 5. Theme Toggle ──────────────────────────────────────
  const themeToggle = document.getElementById('theme-toggle');
  const html        = document.documentElement;

  // Persist preference
  const savedTheme = localStorage.getItem('fs-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('fs-theme', next);
  });

  // ── 6. Typing Animation ──────────────────────────────────
  const typedEl  = document.getElementById('typed-text');
  const phrases  = [
    'Tech Entrepreneur',
    'SaaS Builder',
    'Database ADMINSTRATOR',
    'Problem Solver',
    'Open-Source Dev',
    'Product Thinker',
    'Computing With Business Management',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let typingTimeout;

  function type() {
    const currentPhrase = phrases[phraseIdx];

    if (deleting) {
      typedEl.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typedEl.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
    }

    let delay = deleting ? 60 : 110;

    if (!deleting && charIdx === currentPhrase.length) {
      // Pause at end of phrase
      delay = 2000;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting  = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }

    typingTimeout = setTimeout(type, delay);
  }

  type();

  // ── 7. Scroll Reveal (Intersection Observer) ─────────────
  const revealEls = document.querySelectorAll('.reveal-up');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after reveal for performance
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  revealEls.forEach(el => revealObserver.observe(el));

  // ── 8. Skill Bar Animation ───────────────────────────────
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        const width = fill.getAttribute('data-width') || '0';
        // Small delay to let reveal animation play first
        setTimeout(() => {
          fill.style.width = `${width}%`;
        }, 200);
        barObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(bar => barObserver.observe(bar));

  // ── 9. Project Filtering ─────────────────────────────────
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          // Show
          card.classList.remove('hidden');
          // Re-trigger reveal animation
          card.classList.remove('visible');
          setTimeout(() => card.classList.add('visible'), 50);
        } else {
          // Hide
          card.classList.add('hidden');
        }
      });
    });
  });

  // ── 10. Contact Form Validation ──────────────────────────
  const form      = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const btnText   = document.getElementById('btn-text');
  const success   = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let valid = true;

      // Validate helper
      function validateField(id, errorId, rules) {
        const input = document.getElementById(id);
        const error = document.getElementById(errorId);
        const val   = input.value.trim();
        let msg     = '';

        if (rules.required && !val) {
          msg = 'This field is required.';
        } else if (rules.minLength && val.length < rules.minLength) {
          msg = `Minimum ${rules.minLength} characters.`;
        } else if (rules.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          msg = 'Please enter a valid email address.';
        }

        if (msg) {
          error.textContent = msg;
          input.classList.add('error');
          valid = false;
        } else {
          error.textContent = '';
          input.classList.remove('error');
        }
      }

      validateField('name',    'name-error',    { required: true, minLength: 2 });
      validateField('email',   'email-error',   { required: true, email: true });
      validateField('subject', 'subject-error', { required: true, minLength: 3 });
      validateField('message', 'message-error', { required: true, minLength: 10 });

      if (!valid) return;

      // Simulate sending
      submitBtn.disabled   = true;
      btnText.textContent  = 'Sending…';

      setTimeout(() => {
        submitBtn.disabled  = false;
        btnText.textContent = 'Send Message';
        form.reset();
        success.classList.add('visible');

        setTimeout(() => success.classList.remove('visible'), 5000);
      }, 1800);
    });

    // Live error clearing
    form.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('input', () => {
        const errorEl = document.getElementById(`${field.id}-error`);
        if (errorEl) errorEl.textContent = '';
        field.classList.remove('error');
      });
    });
  }

  // ── 11. Scroll-to-Top Button ─────────────────────────────
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── 12. Smooth Scroll for Anchor Links ───────────────────
  // (CSS scroll-behavior:smooth handles most cases, but this
  //  adds offset correction for the sticky nav)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});
