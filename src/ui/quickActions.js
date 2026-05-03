/**
 * Quick Actions Component — India-focused preset questions
 */

const QUICK_ACTIONS = [
  { id: 'qa-register', label: '📋 Voter ID kaise banaye?', query: 'How do I register to vote in India?' },
  { id: 'qa-check', label: '🔍 Voter list mein naam check karo', query: 'How can I check if my name is on the voter list?' },
  { id: 'qa-polling', label: '📍 Mera polling booth kahan hai?', query: 'Where is my polling booth?' },
  { id: 'qa-evm', label: '🗳️ EVM pe vote kaise dein?', query: 'How does EVM voting work?' },
  { id: 'qa-nota', label: '❌ NOTA kya hota hai?', query: 'What is NOTA and when should I use it?' },
  { id: 'qa-rights', label: '⚖️ Mera voting right', query: 'What are my voting rights in India?' },
];

/**
 * Render quick action buttons.
 * @param {function} onSelect - Callback when a quick action is clicked
 */
export function renderQuickActions(onSelect) {
  const container = document.getElementById('quick-actions-area');
  container.innerHTML = `
    <div class="quick-actions" role="group" aria-label="Common questions">
      ${QUICK_ACTIONS.map((qa) => `
        <button
          class="quick-action-btn"
          id="${qa.id}"
          data-query="${qa.query}"
          aria-label="${qa.query}"
        >${qa.label}</button>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('.quick-action-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      onSelect(btn.dataset.query);
    });
  });
}
