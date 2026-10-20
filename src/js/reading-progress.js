/**
 * Reading Progress Indicator
 * Updates the sticky/fixed progress bar based on scroll depth of the editorial article.
 */

export function initReadingProgress() {
  const progressBar = document.getElementById('reading-progress-fill') || document.getElementById('readingProgress');
  if (!progressBar) return;

  function updateProgress() {
    const article = document.querySelector('article.editorial-article') || document.querySelector('.article-body') || document.body;
    if (!article) return;

    const rect = article.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const articleTop = rect.top + scrollTop;
    const articleHeight = article.offsetHeight;
    const windowHeight = window.innerHeight;

    if (articleHeight <= 0) return;

    // Progress from top of article entering viewport to bottom leaving
    const progress = Math.min(
      Math.max((scrollTop - articleTop + windowHeight * 0.15) / Math.max(1, articleHeight - windowHeight * 0.7), 0),
      1
    );

    progressBar.style.width = (progress * 100) + '%';
    progressBar.setAttribute('aria-valuenow', Math.round(progress * 100).toString());
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
}

if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initReadingProgress);
}
