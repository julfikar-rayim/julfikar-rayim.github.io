
// ==========================================
// JULFIKAR RAYIM — PORTFOLIO INTERACTIONS
// Mobile-first, accessible and performance-aware
// ==========================================


// ------------------------------------------
// 1. MOBILE NAVIGATION
// ------------------------------------------

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

function closeNavigation() {
  nav?.classList.remove('open');

  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');

  if (menuToggle) {
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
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

  menuToggle.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeNavigation);
});


// ------------------------------------------
// 2. THEME SWITCHER
// ------------------------------------------

const themeToggle = document.getElementById('themeToggle');

function getSavedTheme() {
  try {
    return localStorage.getItem('jr-theme');
  } catch (error) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem('jr-theme', theme);
  } catch (error) {
    // Theme still works for the current page.
  }
}

const savedTheme = getSavedTheme();

if (savedTheme === 'light') {
  document.body.classList.add('light');
}

function updateThemeIcon() {
  const icon = document.querySelector('#themeToggle i');

  if (!icon) return;

  icon.className = document.body.classList.contains('light')
    ? 'fa-solid fa-sun'
    : 'fa-solid fa-moon';

  themeToggle?.setAttribute(
    'aria-label',
    document.body.classList.contains('light')
      ? 'Switch to dark theme'
      : 'Switch to light theme'
  );
}

updateThemeIcon();

themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('light');

  const theme = document.body.classList.contains('light')
    ? 'light'
    : 'dark';

  saveTheme(theme);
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
// 4. REDUCED MOTION SUPPORT
// ------------------------------------------

const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;


// ------------------------------------------
// 5. SCROLL REVEAL ANIMATION
// ------------------------------------------

const revealTargets = document.querySelectorAll(
  '.section-head, .about-layout, .info-list, .filters, ' +
  '.project-card, .skill, .skill-summary, .service, ' +
  '.timeline-item, .journey-footer, .note-card, ' +
  '.contact-info, .contact-form'
);

revealTargets.forEach((element, index) => {
  element.classList.add('reveal');

  element.style.setProperty(
    '--reveal-delay',
    `${(index % 4) * 75}ms`
  );
});

if (
  !reduceMotion &&
  'IntersectionObserver' in window
) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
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


// ------------------------------------------
// 6. SCROLL PROGRESS + ACTIVE NAVIGATION
// ------------------------------------------

const progress = document.getElementById('scrollProgress');
const backTop = document.getElementById('backToTop');

const navLinks = [
  ...document.querySelectorAll('.nav a')
];

const sections = [
  ...document.querySelectorAll('main section[id]')
];

let scrollTick = false;

function onScroll() {
  if (scrollTick) return;

  scrollTick = true;

  requestAnimationFrame(() => {
    const maxScroll =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const percentage = maxScroll > 0
      ? (window.scrollY / maxScroll) * 100
      : 0;

    if (progress) {
      progress.style.width = `${percentage}%`;
    }

    backTop?.classList.toggle(
      'visible',
      window.scrollY > 520
    );

    let currentSection = '';

    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(link => {
      const active =
        link.getAttribute('href') === `#${currentSection}`;

      link.classList.toggle('active', active);

      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    scrollTick = false;
  });
}

window.addEventListener('scroll', onScroll, {
  passive: true
});

onScroll();

backTop?.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? 'auto' : 'smooth'
  });
});


// ------------------------------------------
// 7. AUTOMATIC FOOTER YEAR
// ------------------------------------------

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ------------------------------------------
// 8. PROJECT MODAL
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

  const title =
    card.querySelector('h3')?.textContent.trim() || 'Project';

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
    modalStatus.textContent =
      status?.textContent || 'Project';

    modalStatus.className =
      status?.className || 'status';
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


// Open modal from project cards.

document.querySelectorAll('.project-open').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();

    const card = link.closest('.project-card');

    openProjectModal(card);
  });
});


// Close modal button.

modalClose?.addEventListener(
  'click',
  closeProjectModal
);


// Close by clicking backdrop.

modal?.querySelectorAll('[data-modal-close]').forEach(element => {
  element.addEventListener('click', closeProjectModal);
});


// Close modal when clicking contact.

modalContact?.addEventListener('click', () => {
  closeProjectModal();
});


// Escape key + basic keyboard focus handling.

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
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
// 9. CONTACT FORM
// ------------------------------------------

// Portfolio contact recipient.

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
    `Name: ${name}\n` +
    `Email: ${email}\n\n` +
    `${message}`
  );

  const mailtoURL =
    `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  if (formHint) {
    formHint.textContent =
      'Opening your email application...';
  }

  window.location.href = mailtoURL;
});


// ------------------------------------------
// 10. DESKTOP CARD TILT EFFECT
// ------------------------------------------

if (
  !reduceMotion &&
  window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches
) {

  document.querySelectorAll(
    '.skill, .project-card'
  ).forEach(card => {

    card.addEventListener('pointermove', event => {

      const rect = card.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 8;
      const rotateX = (0.5 - y) * 7;

      card.style.transform =
        `perspective(850px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });

  });

}


// ==========================================
// END OF JULFIKAR RAYIM PORTFOLIO SCRIPT
// ==========================================
