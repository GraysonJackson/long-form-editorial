import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: './', // relative base ensures it works on GitHub Pages (/long-form-editorial/) and local preview
  build: {
    outDir: 'out',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        article1: resolve(__dirname, 'article-1.html'),
        article2: resolve(__dirname, 'article-2.html'),
        article3: resolve(__dirname, 'article-3.html'),
        article: resolve(__dirname, 'article.html')
      }
    }
  }
})
