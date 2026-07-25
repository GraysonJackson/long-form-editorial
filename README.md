# The Editorial — A Typography-First Publication

A long-form editorial site designed around Swiss typography principles. This project demonstrates that strong visual hierarchy, type scale, and whitespace can carry an entire design without relying on decoration.

## What It Is

The site is a magazine-style publication with a homepage listing articles and a full article page. The design uses Playfair Display for headlines and Inter for body text, with a strict typographic scale and minimal visual elements.

I built this to explore whether a typography-first approach could produce a compelling reading experience on the web. The answer is yes, but it requires discipline — every margin, every line-height value, every font-size decision matters more when there's nothing else to fall back on.

## Key Decisions

The article page uses a reading progress bar that tracks scroll position through the article body. Rather than measuring the entire page, it only tracks the article content, so the bar completes when you finish reading — not when you reach the footer.

The table of contents builds itself from the article's h2 and h3 elements using JavaScript, then uses IntersectionObserver to highlight the active section as you scroll. This means adding new sections to an article automatically updates the TOC without any manual maintenance.

Pull quotes are styled using a `<figure>` element with borders that create visual separation without backgrounds or shadows. The drop cap on the first paragraph uses CSS `::first-letter` — no images, no custom fonts, just a larger weight of the existing serif display type.

## Structure

- `index.html` — Homepage with article listing
- `article.html` — Full article with TOC and reading progress
- `src/styles/` — CSS organized by page
- `src/js/` — Reading progress tracker and TOC generator

## Technologies

Built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools, no dependencies. Google Fonts provides the typefaces. This was intentional — the project is about typography and layout, not technical complexity.

The CSS uses custom properties for consistent spacing and type scale, with a responsive breakpoint at 768px that adjusts font sizes and margins for smaller screens.

## Running Locally

Open `index.html` in a browser. No server required — everything runs client-side.

## Design Constraints

- No drop shadows
- No gradients  
- Two font families maximum
- Black and white only, with gray for secondary text
- Every visual element must serve the content or the hierarchy

## What I'd Do Differently

With more time, I'd add proper footnotes that appear in the margin on wide viewports and collapse to tap-to-expand on mobile. The current article structure would support this — it's a content layer problem, not a layout problem. I'd also explore variable fonts to reduce the number of network requests while maintaining the type scale.

## Presentation Guidelines

This project works well for design portfolio presentations. Here's how I'd frame it:

**The design problem:** Create a compelling reading experience using only typography and whitespace. No color accents, no illustrations, no decorative elements.

**The constraint I set:** Two typefaces, one color (black), and a strict typographic scale derived from a base unit of 8px. Every spacing value must be a multiple of this base.

**The decision I'd defend in an interview:** Building the TOC from the DOM rather than hardcoding it. This makes the component maintainable — writers can add or remove sections without touching the navigation code. It's a small technical decision, but it reflects how I think about building systems rather than pages.

**What this piece demonstrates:** Type hierarchy, grid-based layout, responsive design without a framework, progressive enhancement (the site works without JavaScript), and restraint. Sometimes the hardest design skill is knowing what not to add.