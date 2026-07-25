// Table of contents with active section highlighting
// Uses IntersectionObserver to track which heading is in view
document.addEventListener('DOMContentLoaded', () => {
    const article = document.querySelector('.article-body');
    if (!article) return;

    // Build TOC from headings
    const headings = article.querySelectorAll('h2, h3');
    if (headings.length === 0) return;

    const toc = document.createElement('nav');
    toc.className = 'toc';
    toc.innerHTML = '<h4 class="toc-title">Contents</h4>';

    const tocList = document.createElement('ol');
    tocList.className = 'toc-list';

    headings.forEach((heading, i) => {
        // Add ID for linking
        heading.id = 'section-' + i;

        const li = document.createElement('li');
        li.className = 'toc-item' + (heading.tagName === 'H3' ? ' toc-item--sub' : '');

        const a = document.createElement('a');
        a.href = '#section-' + i;
        a.textContent = heading.textContent;
        a.className = 'toc-link';
        a.dataset.section = 'section-' + i;

        li.appendChild(a);
        tocList.appendChild(li);
    });

    toc.appendChild(tocList);

    // Insert TOC after article header
    const articleHeader = document.querySelector('.article-header');
    articleHeader.parentNode.insertBefore(toc, articleHeader.nextSibling);

    // IntersectionObserver for active section tracking
    const tocLinks = toc.querySelectorAll('.toc-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                tocLinks.forEach(link => {
                    link.classList.toggle('toc-link--active', link.dataset.section === id);
                });
            }
        });
    }, {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    });

    headings.forEach(heading => observer.observe(heading));
});