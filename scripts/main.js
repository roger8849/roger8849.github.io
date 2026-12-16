/**
 * Roger Steven Ramírez Espejo — Personal GitHub Pages Site
 * Lightweight progressive enhancement: theme persistence, scroll progress,
 * active section indicator, project domain filtering, copy-to-clipboard helpers,
 * and expandable earlier-career timeline.
 */
(function () {
  'use strict';

  const root = document.documentElement;
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  async function copyText(text, successMessage) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.focus();
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      showToast(successMessage);
    } catch (_err) {
      showToast('Unable to copy automatically — please select and copy manually.');
    }
  }

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Light Warm Archival Paper / Dark Night Study)
     ------------------------------------------------------------------------ */
  const themeToggleBtn = document.getElementById('theme-toggle-btn');

  function getActiveTheme() {
    const explicit = root.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (_err) {
      /* Ignore storage quota/privacy mode errors */
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  function closeMobileDrawer() {
    if (!mobileMenuBtn || !mobileNavDrawer) return;
    mobileNavDrawer.classList.remove('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileNavDrawer.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNavDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMobileDrawer();
    });
  }

  /* ------------------------------------------------------------------------
     3. Reading Scroll Progress & Active Section Scrollspy
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
    );
    observedSections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Graceful Scroll Reveal (Progressive Enhancement)
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealItems.length > 0) {
    document.body.classList.add('js-enhanced');
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -48px 0px', threshold: 0.06 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Earlier Career Expand / Collapse Toggle
     ------------------------------------------------------------------------ */
  const earlierBtn = document.getElementById('earlier-career-btn');
  const earlierPanel = document.getElementById('earlier-career-panel');

  if (earlierBtn && earlierPanel) {
    earlierBtn.addEventListener('click', () => {
      const willOpen = earlierPanel.hasAttribute('hidden');
      if (willOpen) {
        earlierPanel.removeAttribute('hidden');
      } else {
        earlierPanel.setAttribute('hidden', '');
      }
      earlierBtn.setAttribute('aria-expanded', String(willOpen));
      const label = earlierBtn.querySelector('span');
      if (label) {
        label.textContent = willOpen ? 'Hide Earlier Roles' : 'Show Earlier Roles (4)';
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Engineering Systems Domain Filter
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const systemCards = Array.from(document.querySelectorAll('.system-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      systemCards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(/\s+/);
        const match = selected === 'all' || cats.includes(selected);
        if (match) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Copy Personal Email & Academic BibTeX Citations
     ------------------------------------------------------------------------ */
  const bibtexEntries = {
    javeriana2024: `@mastersthesis{ramirezespejo2024gcp,
  author  = {Ram{\\'i}rez Espejo, Roger Steven},
  title   = {An{\\'a}lisis autom{\\'a}tico de mejores pr{\\'a}cticas de arquitectura en implementaciones de Google Cloud},
  school  = {Pontificia Universidad Javeriana},
  year    = {2024},
  address = {Bogot{\\'a}, Colombia},
  url     = {https://repository.javeriana.edu.co/items/e89ecff9-5c97-4328-a065-1551cd560512}
}`,
    unal2023: `@mastersthesis{ramirezespejo2023sap,
  author  = {Ram{\\'i}rez Espejo, Roger Steven},
  title   = {An{\\'a}lisis est{\\'a}tico autom{\\'a}tico de c{\\'o}digo fuente para proyectos de migraci{\\'o}n a SAP Commerce Cloud},
  school  = {Universidad Nacional de Colombia},
  year    = {2023},
  address = {Bogot{\\'a}, Colombia},
  url     = {https://bffrepositorio.unal.edu.co/server/api/core/bitstreams/106543f5-931a-4fcf-9897-53e4cc58b30b/content}
}`,
    poligran2010: `@thesis{ramirezespejo2010hair,
  author  = {Ram{\\'i}rez Espejo, Roger Steven},
  title   = {C{\\'o}mputo y Simulaci{\\'o}n del Cabello Humano},
  type    = {Undergraduate Dissertation (B.Eng. in Software Engineering)},
  school  = {Polit{\\'e}cnico Grancolombiano},
  year    = {2010},
  address = {Bogot{\\'a}, Colombia},
  url     = {https://alejandria.poligran.edu.co/items/a5577d23-3d0a-47d3-b2b3-f5cc9c7b0f7e}
}`
  };

  document.querySelectorAll('[data-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-email');
      if (email) {
        copyText(email, `Copied ${email} to clipboard`);
      }
    });
  });

  document.querySelectorAll('.copy-bibtex-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-bibtex');
      if (key && bibtexEntries[key]) {
        copyText(bibtexEntries[key], 'BibTeX citation copied to clipboard');
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Footer Year Sync
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    if (currentYear >= 2026) {
      yearEl.textContent = String(currentYear);
    }
  }
})();
