/**
 * Timeline Component
 * Renders election process phases as an expandable vertical timeline.
 */

import { getStepsForContext } from '../data/electionSteps.js';

/**
 * Render the election timeline.
 * @param {string} voterContext - User's voter type for step filtering
 */
export function renderTimeline(voterContext = 'learning') {
  const container = document.getElementById('timeline-root');
  if (!container) return;
  const phases = getStepsForContext(voterContext);

  container.innerHTML = `
    <div class="timeline-header">
      <h2>Election Process Timeline</h2>
      <p>Follow these phases to navigate the election process step by step.</p>
    </div>
    <div class="timeline-phases" role="list" aria-label="Election process phases">
      ${phases.map((phase, index) => renderPhase(phase, index)).join('')}
    </div>
  `;

  // Attach expand/collapse handlers
  container.querySelectorAll('.phase-header').forEach((header) => {
    header.addEventListener('click', () => togglePhase(header));
    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePhase(header);
      }
    });
  });
}

/**
 * Renders a single phase of the election process.
 * @param {object} phase 
 * @param {number} index 
 */
function renderPhase(phase, index) {
  return `
    <div class="timeline-phase" role="listitem">
      <div class="phase-card">
        <div
          class="phase-header"
          role="button"
          tabindex="0"
          aria-expanded="false"
          aria-controls="phase-content-${phase.id}"
          id="phase-header-${phase.id}"
        >
          <div>
            <div class="phase-title">${phase.title}</div>
            <div class="phase-timeline-label">${phase.typicalTimeline}</div>
          </div>
          <span class="phase-chevron" aria-hidden="true"></span>
        </div>
        <div class="phase-description">${phase.description}</div>
        <div class="phase-steps hidden" id="phase-content-${phase.id}">
          ${phase.steps.map((step) => renderStep(step)).join('')}
          ${phase.steps.length === 0 ? '<p class="text-sm text-muted" style="padding: var(--space-3)">No specific steps for your context in this phase.</p>' : ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders a single step within a phase.
 * @param {object} step 
 */
function renderStep(step) {
  return `
    <div class="step-item">
      <div class="step-title">${step.title}</div>
      <div class="step-detail">${step.detail}</div>
      ${step.actionUrl ? `<a href="${step.actionUrl}" target="_blank" rel="noopener noreferrer" class="text-sm" style="margin-top: var(--space-2); display: inline-block;">Visit resource →</a>` : ''}
    </div>
  `;
}

/**
 * Toggles the expanded state of a phase.
 * @param {HTMLElement} headerEl 
 */
function togglePhase(headerEl) {
  const expanded = headerEl.getAttribute('aria-expanded') === 'true';
  const contentId = headerEl.getAttribute('aria-controls');
  const contentEl = document.getElementById(contentId);

  headerEl.setAttribute('aria-expanded', !expanded);

  if (contentEl) {
    contentEl.classList.toggle('hidden', expanded);
  }
}
