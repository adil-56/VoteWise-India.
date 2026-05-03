/**
 * Chat Component
 * Renders chat messages, typing indicator, handles input.
 */

import { escapeHtml } from '../validation/inputSanitizer.js';
import { t } from '../data/translations.js';
import { getCurrentLanguage } from '../logic/languageController.js';

const messagesEl = () => document.getElementById('chat-messages');
const inputEl = () => document.getElementById('chat-input');
const sendBtnEl = () => document.getElementById('send-btn');

/**
 * Initialize chat event listeners.
 * @param {function} onSendMessage - Callback for sending messages
 */
export function initChat(onSendMessage) {
  const input = inputEl();
  const sendBtn = sendBtnEl();
  if (!input || !sendBtn) return;

  input.addEventListener('input', () => {
    sendBtn.disabled = input.value.trim().length === 0;
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && input.value.trim()) {
      e.preventDefault();
      submitMessage(onSendMessage);
    }
  });

  sendBtn.addEventListener('click', () => {
    if (input.value.trim()) {
      submitMessage(onSendMessage);
    }
  });
}

/**
 * Handles the logic for submitting a user message.
 * @param {function} onSendMessage 
 */
function submitMessage(onSendMessage) {
  const input = inputEl();
  const message = input.value.trim();
  if (!message) return;

  input.value = '';
  sendBtnEl().disabled = true;
  onSendMessage(message);
}

/**
 * Add a message to the chat display.
 * @param {string} content - Message text
 * @param {string} role - 'user' or 'assistant'
 * @param {string} source - Origin of the data
 */
export function addChatMessage(content, role = 'assistant', source = '') {
  const container = messagesEl();
  if (!container) return;

  const messageEl = document.createElement('div');
  messageEl.className = `chat-message ${role}`;

  const avatarClass = role === 'assistant' ? 'assistant' : 'user';
  const formattedContent = role === 'assistant' ? formatMarkdown(content) : escapeHtml(content);
  const lang = getCurrentLanguage();

  let sourceHtml = '';
  if (source && role === 'assistant') {
    const sourceLabels = {
      'knowledge-base': t('src_knowledge', lang),
      'gemini': t('src_gemini', lang),
      'civic-api': t('src_civic', lang),
      'fallback': t('src_fallback', lang),
      'error': '⚠️ Error',
    };
    sourceHtml = `<div class="message-source">${sourceLabels[source] || source}</div>`;
  }

  let actionHtml = '';
  if (role === 'assistant') {
    const msgId = 'msg-' + Date.now();
    actionHtml = `
      <div class="message-actions">
        <button class="msg-action-btn share-btn" onclick="window.shareWhatsApp('${msgId}')" title="Share to WhatsApp">Share</button>
      </div>
    `;
    messageEl.innerHTML = `
      <div class="message-avatar ${avatarClass}" aria-hidden="true"></div>
      <div class="message-content-wrapper">
        <div class="message-bubble" id="${msgId}">${formattedContent}</div>
        <div class="message-footer">
          ${sourceHtml}
          ${actionHtml}
        </div>
      </div>
    `;
  } else {
    messageEl.innerHTML = `
      <div class="message-avatar ${avatarClass}" aria-hidden="true"></div>
      <div class="message-content-wrapper">
        <div class="message-bubble">${formattedContent}</div>
      </div>
    `;
  }

  container.appendChild(messageEl);
  container.scrollTop = container.scrollHeight;
}

/** Show typing indicator. */
export function showTypingIndicator() {
  const container = messagesEl();
  if (!container) return;

  const typingEl = document.createElement('div');
  typingEl.className = 'chat-message assistant';
  typingEl.id = 'typing-indicator';
  typingEl.setAttribute('aria-label', 'Assistant is typing');
  typingEl.innerHTML = `
    <div class="message-avatar assistant" aria-hidden="true"></div>
    <div class="message-bubble">
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;
  container.appendChild(typingEl);
  container.scrollTop = container.scrollHeight;
}

/** Remove typing indicator. */
export function hideTypingIndicator() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

/**
 * Set chat input enabled/disabled.
 * @param {boolean} enabled 
 */
export function setChatEnabled(enabled) {
  const input = inputEl();
  const sendBtn = sendBtnEl();
  if (!input || !sendBtn) return;

  input.disabled = !enabled;
  if (!enabled) sendBtn.disabled = true;
  if (enabled) input.focus();
}

/**
 * Simple markdown-to-HTML parser for assistant messages.
 * @param {string} text 
 */
function formatMarkdown(text) {
  let html = escapeHtml(text);
  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
  // Italic
  html = html.replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');
  // Bullet lists
  html = html.replace(/^[•\-]\s+(.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
  // Line breaks
  html = html.replace(/\n/g, '<br>');
  return html;
}

/**
 * Global helper for WhatsApp sharing.
 */
window.shareWhatsApp = (elementId) => {
  const text = document.getElementById(elementId)?.innerText;
  if (!text) return;
  
  const shareText = encodeURIComponent(`VoteWise India says:\n\n${text}\n\nAsk your own questions at VoteWise!`);
  window.open(`https://wa.me/?text=${shareText}`, '_blank');
};
