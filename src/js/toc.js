/**
 * Accessible Static Table of Contents Progressive Enhancement
 * Tracks visible sections via IntersectionObserver and highlights active TOC links.
 */

export function initTableOfContents() {
  const tocLinks = document.querySelectorAll('.toc-link, .m-toc-list a');
  if (tocLinks.length === 0) return;

  // Observe all article sections and major headings
  const targets = document.querySelectorAll('section[id], h2[id], h3[id]');
  if (targets.length === 0) return;

  const visibleSections = new Set();

  function updateActiveLink() {
    let currentId = null;

    // Pick top-most visible section
    for (const target of targets) {
      if (visibleSections.has(target.id)) {
        currentId = target.id;
        break;
      }
    }

    if (!currentId && targets.length > 0) {
      // If nothing in rootMargin, find the closest target above the viewport
      const scrollY = window.scrollY;
      for (const target of targets) {
        if (target.offsetTop <= scrollY + 120) {
          currentId = target.id;
        }
      }
    }

    if (currentId) {
      tocLinks.forEach((link) => {
        const href = link.getAttribute('href');
        const isMatch = href === `#${currentId}` || link.dataset.section === currentId;
        link.classList.toggle('active', isMatch);
        link.classList.toggle('toc-link--active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSections.add(entry.target.id);
        } else {
          visibleSections.delete(entry.target.id);
        }
      });
      updateActiveLink();
    },
    {
      rootMargin: '-10% 0px -65% 0px',
      threshold: [0, 0.2, 0.5]
    }
  );

  targets.forEach((target) => observer.observe(target));

  // Handle smooth scroll clicks gracefully
  tocLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
          history.pushState(null, '', href);
          tocLinks.forEach((l) => {
            l.classList.remove('active', 'toc-link--active');
            l.removeAttribute('aria-current');
          });
          link.classList.add('active', 'toc-link--active');
          link.setAttribute('aria-current', 'true');
        }
      }
    });
  });
}

if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initTableOfContents);
}
