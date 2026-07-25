# Long-Form Editorial Swiss Editorial typography-first design for long-form content. Strict grid, large type scale contrast, red or black as the only accent. No drop shadows, no gradients. Proves understanding type hierarchy without relying on decoration.

[Live Demo](https://graysonjackson.github.io/long-form-editorial/)

## What It Does Reading-progress bar tied to scroll position. Pull-quote component that programmatically pulls the largest sentence from a paragraph and enlarges it. Table-of-contents highlights active section via IntersectionObserver. ## Design Decisions Print-inspired details make this feel like a real publication. Hanging punctuation, a baseline grid, footnotes that appear in margin on wide viewports and as tap-to-expand on mobile. The pull-quote component was designed to demonstrate programmatic typography -- it reads paragraph content, identifies the most impactful sentence, and styles it differently. ## Tech Stack - **HTML/CSS/JS** -- No frameworks, no build step - **IntersectionObserver API** -- Section tracking for TOC highlighting - **CSS Custom Properties** -- Consistent type scale and spacing ## Getting Started

```bash
# Serve locally
npx serve .
# Or open index.html directly in browser