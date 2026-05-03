/**
 * Accessibility Controls Component
 * Font size, high contrast, and reduced motion toggles.
 */

/** Render accessibility control buttons. */
export function renderAccessibilityControls() {
  const container = document.getElementById('a11y-controls');
  container.innerHTML = `
    <button
      class="a11y-btn"
      id="a11y-font-size"
      aria-label="Toggle larger text"
      aria-pressed="false"
      title="Larger text"
    >
      <span class="a11y-icon">Aa</span>
      <span class="a11y-label">Text</span>
    </button>
    <button
      class="a11y-btn"
      id="a11y-motion"
      aria-label="Toggle reduced motion"
      aria-pressed="false"
      title="Reduced motion"
    >
      <span class="a11y-icon">◈</span>
      <span class="a11y-label">Motion</span>
    </button>
  `;

  document.getElementById('a11y-font-size').addEventListener('click', toggleFontSize);
  document.getElementById('a11y-motion').addEventListener('click', toggleReducedMotion);
}

function toggleFontSize() {
  const btn = document.getElementById('a11y-font-size');
  const active = document.body.classList.toggle('font-size-large');
  btn.setAttribute('aria-pressed', active);
}


function toggleReducedMotion() {
  const btn = document.getElementById('a11y-motion');
  const active = document.body.classList.toggle('reduced-motion');
  btn.setAttribute('aria-pressed', active);
}
