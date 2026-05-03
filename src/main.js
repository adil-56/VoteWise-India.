/**
 * VoteWise — Main Application Entry
 * Wires UI components to orchestration layer.
 */

import './styles/index.css';
import './styles/components.css';
import './styles/accessibility.css';

import { initChat, addChatMessage, showTypingIndicator, hideTypingIndicator, setChatEnabled } from './ui/chat.js';
import { renderTimeline } from './ui/timeline.js';
import { renderQuickActions } from './ui/quickActions.js';
import { renderAccessibilityControls } from './ui/accessibilityControls.js';
import { renderHome } from './ui/home.js';
import { renderFooter } from './ui/footer.js';

import { getProfile, isOnboarded } from './orchestration/contextManager.js';
import { processMessage, getWelcomeMessage } from './orchestration/assistantController.js';
import { setLanguage } from './logic/languageController.js';
import { initGemini, getApiKeyFromEnv } from './services/geminiService.js';
import { initCivicApi, getCivicKeyFromEnv } from './services/civicService.js';

// --- Initialize Application ---
function init() {
  // Initialize Google services
  const geminiKey = getApiKeyFromEnv();
  const civicKey = getCivicKeyFromEnv();

  // Language Setup
  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.addEventListener('change', (e) => setLanguage(e.target.value));
  }

  if (geminiKey) initGemini(geminiKey);
  if (civicKey) initCivicApi(civicKey);

  // Mobile Menu Setup
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const headerNav = document.getElementById('header-nav');
  if (mobileMenuBtn && headerNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = headerNav.classList.toggle('drawer-open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    });
  }

  // Render persistent UI elements
  renderAccessibilityControls();
  renderFooter();
  initTabNavigation();

  // Render initial Home view and make sure it's visible
  renderHome();
  const homeTab = document.getElementById('tab-home');
  if (homeTab) {
    homeTab.click(); // Force the click event to set active state and remove hidden from panel
  }

  // Initialize chat input handler
  initChat(handleUserMessage);

  // Initialize Chat UI with generic welcome message
  const welcome = getWelcomeMessage();
  addChatMessage(welcome, 'assistant', 'knowledge-base');
  
  // Render quick actions
  renderQuickActions((query) => handleUserMessage(query));

  // Render generic timeline
  renderTimeline('learning');
}

// --- Event Handlers ---
async function handleUserMessage(message) {
  // Show user message in chat
  addChatMessage(message, 'user');
  setChatEnabled(false);
  showTypingIndicator();

  // Process through the assistant pipeline
  const result = await processMessage(message);

  hideTypingIndicator();
  addChatMessage(result.text, 'assistant', result.source);
  setChatEnabled(true);
}

// --- Tab Navigation ---
function initTabNavigation() {
  const nav = document.getElementById('header-nav');
  const tabs = document.querySelectorAll('.nav-tab');
  const panels = document.querySelectorAll('.tab-panel');

  if (!nav) return;

  // Event delegation for tabs
  nav.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('.nav-tab');
    if (!tabBtn) return;

    // Update active states
    tabs.forEach(t => {
      t.setAttribute('aria-selected', 'false');
      t.classList.remove('active');
    });
    tabBtn.setAttribute('aria-selected', 'true');
    tabBtn.classList.add('active');

    // Show panel
    const panelId = tabBtn.getAttribute('aria-controls');
    panels.forEach(p => p.classList.add('hidden'));
    document.getElementById(panelId)?.classList.remove('hidden');
    
    // Close mobile drawer if open
    const headerNav = document.getElementById('header-nav');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (headerNav?.classList.contains('drawer-open')) {
      headerNav.classList.remove('drawer-open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    }
  });
}

// --- Boot ---
init();
