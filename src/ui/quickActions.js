/**
 * Quick Actions Component — India-focused preset questions
 */

import { t } from '../data/translations.js';
import { getCurrentLanguage } from '../logic/languageController.js';

const QUICK_ACTIONS = [
  { id: 'qa-register', key: 'qa_register' },
  { id: 'qa-check', key: 'qa_check' },
  { id: 'qa-polling', key: 'qa_polling' },
  { id: 'qa-evm', key: 'qa_evm' },
  { id: 'qa-nota', key: 'qa_nota' },
  { id: 'qa-rights', key: 'qa_rights' },
];

/**
 * Render quick action buttons.
 * @param {function} onSelect - Callback when a quick action is clicked
 */
export function renderQuickActions(onSelect) {
  const container = document.getElementById('quick-actions-area');
  if (!container) return;

  const lang = getCurrentLanguage();

  container.innerHTML = `
    <div class="quick-actions" role="group" aria-label="Common questions">
      ${QUICK_ACTIONS.map((qa) => {
        const label = t(qa.key, lang);
        const query = t(qa.key + '_query', lang);
        return `
          <button
            class="quick-action-btn"
            id="${qa.id}"
            data-query="${query}"
            aria-label="${query}"
          >${label}</button>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('.quick-action-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      onSelect(btn.dataset.query);
    });
  });
}
