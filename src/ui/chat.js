/**
 * Chat Component
 * Renders chat messages, typing indicator, handles input.
 */

import { escapeHtml } from '../validation/inputSanitizer.js';

const messagesEl = () => document.getElementById('chat-messages');
const inputEl = () => document.getElementById('chat-input');
const sendBtnEl = () => document.getElementById('send-btn');
const micBtnEl = () => document.getElementById('mic-btn');

let isRecording = false;
let recognition = null;

/** Initialize chat event listeners. */
export function initChat(onSendMessage) {
  const input = inputEl();
  const sendBtn = sendBtnEl();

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

  // Voice Input Setup
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition && micBtnEl()) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      input.value += (input.value ? ' ' : '') + transcript;
      sendBtn.disabled = input.value.trim().length === 0;
      stopRecording();
    };

    recognition.onerror = () => stopRecording();
    recognition.onend = () => stopRecording();

    micBtnEl().addEventListener('click', () => {
      if (isRecording) {
        stopRecording();
      } else {
        startRecording();
      }
    });
  } else if (micBtnEl()) {
    micBtnEl().style.display = 'none'; // Hide if not supported
  }
}

function startRecording() {
  if (!recognition) return;
  isRecording = true;
  micBtnEl().classList.add('recording');
  micBtnEl().setAttribute('aria-label', 'Stop recording');
  // Pass current language from logic
  import('../logic/languageController.js').then(({ getCurrentLanguage }) => {
    const langMap = { 'English': 'en-IN', 'Hindi': 'hi-IN', 'Marathi': 'mr-IN', 'Bengali': 'bn-IN', 'Telugu': 'te-IN', 'Tamil': 'ta-IN' };
    recognition.lang = langMap[getCurrentLanguage()] || 'en-IN';
    recognition.start();
  });
}

function stopRecording() {
  if (!recognition) return;
  isRecording = false;
  micBtnEl().classList.remove('recording');
  micBtnEl().setAttribute('aria-label', 'Use voice input');
  recognition.stop();
}

function submitMessage(onSendMessage) {
  const input = inputEl();
  const message = input.value.trim();
  if (!message) return;

  input.value = '';
  sendBtnEl().disabled = true;
  onSendMessage(message);
}

/** Add a message to the chat display. */
export function addChatMessage(content, role = 'assistant', source = '') {
  const container = messagesEl();
  const messageEl = document.createElement('div');
  messageEl.className = `chat-message ${role}`;

  const avatarEmoji = role === 'assistant' ? '🪷' : '👤';
  const avatarClass = role === 'assistant' ? 'assistant' : 'user';

  const formattedContent = role === 'assistant' ? formatMarkdown(content) : escapeHtml(content);

  let sourceHtml = '';
  if (source && role === 'assistant') {
    const sourceLabels = {
      'knowledge-base': '📚 Jaankari Base',
      'gemini': '✨ AI Saathi',
      'civic-api': '🏛️ Sarkari Data',
      'fallback': '📋 Offline Guide',
      'error': '⚠️ Error',
    };
    sourceHtml = `<div class="message-source">${sourceLabels[source] || source}</div>`;
  }

  let actionHtml = '';
  if (role === 'assistant') {
    // Generate unique ID for the text to synthesize
    const msgId = 'msg-' + Date.now();
    actionHtml = `
      <div class="message-actions">
        <button class="msg-action-btn speak-btn" onclick="window.speakText('${msgId}')" title="Read aloud">Listen</button>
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
      <div>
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
  const typingEl = document.createElement('div');
  typingEl.className = 'chat-message assistant';
  typingEl.id = 'typing-indicator';
  typingEl.setAttribute('aria-label', 'Assistant is typing');
  typingEl.innerHTML = `
    <div class="message-avatar assistant" aria-hidden="true">🪷</div>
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

/** Set chat input enabled/disabled. */
export function setChatEnabled(enabled) {
  const input = inputEl();
  const sendBtn = sendBtnEl();
  input.disabled = !enabled;
  if (!enabled) sendBtn.disabled = true;
  if (enabled) input.focus();
}

/** Simple markdown-to-HTML for assistant messages. */
function formatMarkdown(text) {
  let html = escapeHtml(text);
  // Bold: **text** or __text__
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
  // Italic: *text* or _text_
  html = html.replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');
  // Bullet lists
  html = html.replace(/^[•\-]\s+(.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
  // Line breaks
  html = html.replace(/\n/g, '<br>');
  return html;
}

// Attach global functions for inline onClick handlers
window.speakText = (elementId) => {
  const text = document.getElementById(elementId)?.innerText;
  if (!text) return;
  
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }
  
  const utterance = new SpeechSynthesisUtterance(text);
  import('../logic/languageController.js').then(({ getCurrentLanguage }) => {
    const langMap = { 'English': 'en-IN', 'Hindi': 'hi-IN', 'Marathi': 'mr-IN', 'Bengali': 'bn-IN', 'Telugu': 'te-IN', 'Tamil': 'ta-IN' };
    utterance.lang = langMap[getCurrentLanguage()] || 'en-IN';
    window.speechSynthesis.speak(utterance);
  });
};

window.shareWhatsApp = (elementId) => {
  const text = document.getElementById(elementId)?.innerText;
  if (!text) return;
  
  const shareText = encodeURIComponent(`VoteWise India says:\n\n${text}\n\nAsk your own questions at VoteWise!`);
  window.open(`https://wa.me/?text=${shareText}`, '_blank');
};
