/**
 * Print Stylesheet Preview Mode Toggle
 * Allows interactive verification of print styling directly within the browser viewport.
 */

export function togglePrintMode() {
  const isPrint = document.body.classList.toggle('simulated-print');
  const btn = document.getElementById('toggle-print-btn');
  if (btn) {
    btn.textContent = isPrint ? 'EXIT PRINT PREVIEW' : 'PRINT STYLESHEET PREVIEW';
    btn.setAttribute('aria-pressed', isPrint ? 'true' : 'false');
  }
}

if (typeof window !== 'undefined') {
  window.togglePrintMode = togglePrintMode;

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('toggle-print-btn');
    if (btn) {
      btn.addEventListener('click', togglePrintMode);
    }
  });
}
