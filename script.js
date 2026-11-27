
// ==========================================
// JULFIKAR RAYIM — OPTIMIZED PORTFOLIO
// Mobile-first, accessible and performance-aware
// ==========================================


// ------------------------------------------
// 1. MOBILE NAVIGATION
// ------------------------------------------

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const menuIcon = menuToggle?.querySelector('i');

function closeNavigation() {
  nav?.classList.remove('open');

  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');

  if (menuIcon) {
    menuIcon.className = 'fa-solid fa-bars';
  }
}

menuToggle?.addEventListener('click', () => {
  if (!nav) return;

  const open = nav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute(
    'aria-label',
    open ? 'Close navigation' : 'Open navigation'
  );

  if (menuIcon) {
    menuIcon.className = open
      ? 'fa-solid fa-xmark'
      : 'fa-solid fa-bars';
  }
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeNavigation);
});


// ------------------------------------------
// 2. THEME SWITCHER
// ------------------------------------------

const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle?.querySelector('i');

function getSavedTheme() {
  try {
    return localStorage.getItem('jr-theme');
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem('jr-theme', theme);
  } catch {
    // Theme remains active for this page session.
  }
}

function updateThemeIcon() {
  const isLight = document.body.classList.contains('light');

  if (themeIcon) {
    themeIcon.className = isLight
      ? 'fa-solid fa-sun'
      : 'fa-solid fa-moon';
  }

  themeToggle?.setAttribute(
    'aria-label',
    isLight
      ? 'Switch to dark theme'
      : 'Switch to light theme'
  );
}

if (getSavedTheme() === 'light') {
  document.body.classList.add('light');
}

updateThemeIcon();

themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('light');

  saveTheme(
    document.body.classList.contains('light')
      ? 'light'
      : 'dark'
  );

  updateThemeIcon();
});


// ------------------------------------------
// 3. PROJECT CATEGORY FILTER
// ------------------------------------------

const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach(item => {
      const active = item === button;

      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });

    projectCards.forEach(card => {
      const matches =
        selectedFilter === 'all' ||
        card.dataset.category === selectedFilter;

      card.hidden = !matches;
    });
  });
});


// ------------------------------------------
// 4. REDUCED MOTION
// ------------------------------------------

const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;


// ------------------------------------------
// 5. SCROLL REVEAL
// ------------------------------------------

const revealTargets = document.querySelectorAll(
  '.section-head, .about-layout, .info-list, .filters, ' +
  '.project-card, .skill, .skill-summary, .service, ' +
  '.timeline-item, .journey-footer, .note-card, ' +
  '.contact-info, .contact-form'
);

if (revealTargets.length) {
  if (!reduceMotion && 'IntersectionObserver' in window) {

    revealTargets.forEach((element, index) => {
      element.classList.add('reveal');

      element.style.setProperty(
        '--reveal-delay',
        `${(index % 4) * 75}ms`
      );
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    revealTargets.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    revealTargets.forEach(element => {
      element.classList.add('is-visible');
    });
  }
}


// ------------------------------------------
// 6. SCROLL PROGRESS + BACK TO TOP
// ------------------------------------------

const progress = document.getElementById('scrollProgress');
const backTop = document.getElementById('backToTop');

let scrollScheduled = false;

function updateScrollUI() {
  // Read layout values together before changing styles.
  const scrollY = window.scrollY;
  const viewportHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;

  const maxScroll = documentHeight - viewportHeight;

  const percentage = maxScroll > 0
    ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100))
    : 0;

  // Write updates after the measurements.
  if (progress) {
    progress.style.width = `${percentage}%`;
  }

  backTop?.classList.toggle(
    'visible',
    scrollY > 520
  );

  scrollScheduled = false;
}

function onScroll() {
  if (scrollScheduled) return;

  scrollScheduled = true;

  requestAnimationFrame(updateScrollUI);
}

window.addEventListener('scroll', onScroll, {
  passive: true
});

window.addEventListener('resize', onScroll, {
  passive: true
});

updateScrollUI();

backTop?.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? 'auto' : 'smooth'
  });
});


// ------------------------------------------
// 7. ACTIVE NAVIGATION
// IntersectionObserver avoids repeated offsetTop reads.
// ------------------------------------------

const navLinks = document.querySelectorAll('.nav a');
const sections = document.querySelectorAll('main section[id]');

function setActiveNavigation(sectionId) {
  navLinks.forEach(link => {
    const active = link.getAttribute('href') === `#${sectionId}`;

    link.classList.toggle('active', active);

    if (active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if ('IntersectionObserver' in window && sections.length) {
  const navObserver = new IntersectionObserver(
    entries => {
      const visibleSections = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleSections.length) {
        setActiveNavigation(visibleSections[0].target.id);
      }
    },
    {
      rootMargin: '-15% 0px -65% 0px',
      threshold: [0, 0.1, 0.25, 0.5]
    }
  );

  sections.forEach(section => {
    navObserver.observe(section);
  });
}


// ------------------------------------------
// 8. AUTOMATIC FOOTER YEAR
// ------------------------------------------

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ------------------------------------------
// 9. PROJECT MODAL
// ------------------------------------------

const modal = document.getElementById('projectModal');

const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalStatus = document.getElementById('modalStatus');
const modalDescription = document.getElementById('modalDescription');

const modalClose = document.getElementById('modalClose');
const modalContact = document.getElementById('modalContact');

let lastFocusedElement = null;

const projectDescriptions = {
  'EduNexa':
    'A planned student and coaching-centre management platform concept, including student records, class operations and guardian communication workflows.',

  'NEXORA AI':
    'A multi-panel AI automation and SaaS concept exploring customer support, social channels and business workflows.',

  'PocketPilot':
    'A personal money-tracking app concept focused on everyday spending, budgets and BDT currency.',

  'MovieVerse':
    'A movie discovery and streaming-platform concept with a separate admin experience.',

  'StudyVerse':
    'A student companion concept for planning, notes, flashcards, focus sessions and learning progress.',

  'Smart Auto-Reply':
    'A research-stage concept for organizing and assisting replies across messaging platforms.'
};

function openProjectModal(card) {
  if (!modal || !card) return;

  const image = card.querySelector('img');
  const title = card.querySelector('h3')?.textContent.trim() || 'Project';
  const status = card.querySelector('.status');

  lastFocusedElement = document.activeElement;

  if (modalImage) {
    modalImage.src = image?.getAttribute('src') || '';
    modalImage.alt = image?.alt || `${title} project preview`;
    modalImage.loading = 'eager';
  }

  if (modalTitle) {
    modalTitle.textContent = title;
  }

  if (modalStatus) {
    modalStatus.textContent = status?.textContent || 'Project';
    modalStatus.className = status?.className || 'status';
  }

  if (modalDescription) {
    modalDescription.textContent =
      projectDescriptions[title] ||
      'A selected project from my learning and building journey.';
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  document.body.classList.add('modal-open');

  modalClose?.focus();
}

function closeProjectModal() {
  if (!modal || !modal.classList.contains('open')) return;

  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');

  document.body.classList.remove('modal-open');

  if (modalImage) {
    modalImage.removeAttribute('src');
    modalImage.alt = '';
    modalImage.loading = 'lazy';
  }

  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }

  lastFocusedElement = null;
}


// Project open buttons.

document.querySelectorAll('.project-open').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();

    openProjectModal(link.closest('.project-card'));
  });
});


// Modal close controls.

modalClose?.addEventListener('click', closeProjectModal);

modal?.querySelectorAll('[data-modal-close]').forEach(element => {
  element.addEventListener('click', closeProjectModal);
});

modalContact?.addEventListener('click', closeProjectModal);


// Keyboard controls.

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (modal?.classList.contains('open')) {
      closeProjectModal();
    }

    closeNavigation();
    return;
  }

  if (
    event.key !== 'Tab' ||
    !modal?.classList.contains('open')
  ) {
    return;
  }

  const focusableElements = [
    ...modal.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), ' +
      'textarea:not([disabled]), select:not([disabled]), ' +
      '[tabindex]:not([tabindex="-1"])'
    )
  ].filter(element => element.offsetParent !== null);

  if (!focusableElements.length) return;

  const first = focusableElements[0];
  const last = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (
    !event.shiftKey &&
    document.activeElement === last
  ) {
    event.preventDefault();
    first.focus();
  }
});


// ------------------------------------------
// 10. CONTACT FORM
// ------------------------------------------

const CONTACT_EMAIL = 'julfikarrayim@gmail.com';

const contactForm = document.getElementById('contactForm');
const formHint = document.getElementById('formHint');

contactForm?.addEventListener('submit', event => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const data = new FormData(contactForm);

  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const message = String(data.get('message') || '').trim();

  if (!name || !email || !message) {
    if (formHint) {
      formHint.textContent = 'Please complete all fields.';
    }

    return;
  }

  const subject = encodeURIComponent(
    `Portfolio message from ${name}`
  );

  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  );

  const mailtoURL =
    `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  if (formHint) {
    formHint.textContent = 'Opening your email application...';
  }

  window.location.href = mailtoURL;
});


// ------------------------------------------
// 11. DESKTOP CARD TILT
// Cache element bounds instead of reading them
// on every pointer movement.
// ------------------------------------------

const supportsTilt =
  !reduceMotion &&
  window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches;

if (supportsTilt) {
  document.querySelectorAll('.skill, .project-card').forEach(card => {
    let bounds = null;

    card.addEventListener('pointerenter', () => {
      bounds = card.getBoundingClientRect();
    });

    card.addEventListener('pointermove', event => {
      if (!bounds || !bounds.width || !bounds.height) return;

      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;

      const rotateY = (x - 0.5) * 8;
      const rotateX = (0.5 - y) * 7;

      card.style.transform =
        `perspective(850px) rotateX(${rotateX}deg) ` +
        `rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener('pointerleave', () => {
      bounds = null;
      card.style.transform = '';
    });
  });
}


// ==========================================
// END OF OPTIMIZED PORTFOLIO SCRIPT
// ==========================================
