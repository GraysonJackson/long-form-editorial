// Reading progress bar
// Tracks scroll position and updates a progress indicator
const progressBar = document.getElementById('readingProgress');

function updateProgress() {
    const article = document.querySelector('.article-body');
    if (!article) return;

    const articleTop = article.offsetTop;
    const articleHeight = article.offsetHeight;
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;

    const progress = Math.min(Math.max((scrollTop - articleTop + windowHeight * 0.3) / articleHeight, 0), 1);
    progressBar.style.width = (progress * 100) + '%';
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress, { passive: true });
updateProgress();