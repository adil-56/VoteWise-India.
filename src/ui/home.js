/**
 * Home Component
 * Renders the landing page with 4 structured zones and an onboarding state.
 */

import { updateUI, getCurrentLanguage } from '../logic/languageController.js';

export function renderHome() {
  const root = document.getElementById('home-root');
  if (!root) return;

  // Check first visit
  const hasVisited = localStorage.getItem('votewise_visited');
  let onboardingHtml = '';
  
  if (!hasVisited) {
    onboardingHtml = `
      <div class="onboarding-banner animate-fade-in-up" id="onboarding-zone">
        <div class="onboarding-container">
          <p class="onboarding-text" data-t="onboarding_text">Are you a first-time voter? We've prepared a specialized guide just for you.</p>
          <div class="onboarding-actions">
            <button class="btn-onboarding" id="btn-first-time-yes" data-t="onboarding_yes">Yes, I am</button>
            <button class="btn-onboarding secondary" id="btn-first-time-no" data-t="onboarding_no">No, I'm a returning voter</button>
          </div>
        </div>
      </div>
    `;
  } else {
    // If returning user, hide the chat trust bar as we have one on the home page? 
    // Wait, the chat trust bar is in the chat panel. Leave it alone.
  }

  const html = `
    ${onboardingHtml}

    <!-- Zone 1: Hero -->
    <section class="zone-1-hero animate-fade-in-up">
      <div class="container">
        <h1 class="hero-headline" data-t="hero_title">Empowering India's Democracy through Education.</h1>
        <p class="hero-subheading" data-t="hero_subtitle">A nonpartisan, AI-assisted guide to understanding voter registration, polling booths, and your fundamental democratic rights.</p>
        <div class="hero-actions">
          <button class="btn btn-primary" onclick="document.getElementById('tab-chat').click()" data-t="cta_start">Start Learning</button>
          <a href="https://voters.eci.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn-secondary ghost-white" data-t="cta_official">Official Registration Portal ↗</a>
        </div>
      </div>
    </section>

    <!-- Zone 2: Stats Row -->
    <section class="zone-2-stats animate-fade-in-up" style="animation-delay: 0.1s">
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-number">97Cr+</div>
          <div class="stat-label">Registered Voters</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">22</div>
          <div class="stat-label">Official Languages</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">543</div>
          <div class="stat-label">Lok Sabha Seats</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">100%</div>
          <div class="stat-label">Nonpartisan & Free</div>
        </div>
      </div>
    </section>

    <!-- Zone 3: Citizen Journey -->
    <section class="zone-3-journey animate-fade-in-up" style="animation-delay: 0.2s">
      <div class="container">
        <h2 class="section-title">The Voter Journey</h2>
        <div class="journey-flow">
          <div class="card journey-step interactive" onclick="document.getElementById('tab-chat').click()">
            <div class="step-number">01</div>
            <h3 class="tool-title">Registration</h3>
            <p class="tool-desc">Check your name on the electoral roll or apply via Form 6.</p>
          </div>
          <div class="card journey-step interactive" onclick="document.getElementById('tab-timeline').click()">
            <div class="step-number">02</div>
            <h3 class="tool-title">Timeline</h3>
            <p class="tool-desc">Track election phases from MCC announcement to results.</p>
          </div>
          <div class="card journey-step interactive" onclick="document.getElementById('tab-chat').click()">
            <div class="step-number">03</div>
            <h3 class="tool-title">Preparation</h3>
            <p class="tool-desc">Understand how EVMs and VVPATs work before voting day.</p>
          </div>
          <div class="card journey-step interactive" onclick="document.getElementById('tab-booth').click()">
            <div class="step-number">04</div>
            <h3 class="tool-title">Polling Day</h3>
            <p class="tool-desc">Find your assigned booth and carry valid ECI identification.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Zone 4: Tools Grid -->
    <section class="zone-4-tools animate-fade-in-up" style="animation-delay: 0.3s">
      <div class="container">
        <h2 class="section-title">Platform Features</h2>
        <div class="tools-grid">
          <div class="card interactive" onclick="document.getElementById('tab-chat').click()">
            <h3 class="tool-title">AI Saathi <span class="badge">AI</span></h3>
            <p class="tool-desc">Get instant, localized answers about Indian elections from our educational assistant.</p>
          </div>
          <div class="card interactive" onclick="document.getElementById('tab-timeline').click()">
            <h3 class="tool-title">Election Timeline <span class="badge">LIVE</span></h3>
            <p class="tool-desc">Interactive timeline of all phases — from MCC to government formation.</p>
          </div>
          <div class="card interactive" onclick="document.getElementById('tab-booth').click()">
            <h3 class="tool-title">Find Polling Booth <span class="badge">ECI DATA</span></h3>
            <p class="tool-desc">Locate your ECI-assigned polling booth with your EPIC number.</p>
          </div>
          <div class="card interactive" onclick="document.getElementById('tab-chat').click()">
            <h3 class="tool-title">EVM Guide <span class="badge">MUST READ</span></h3>
            <p class="tool-desc">Learn how to cast your vote securely using Electronic Voting Machines.</p>
          </div>
        </div>
      </div>
    </section>

  `;

  root.innerHTML = html;

  // Apply current language translations
  updateUI(getCurrentLanguage());

  // Bind onboarding events if present
  if (!hasVisited) {
    const btnYes = document.getElementById('btn-first-time-yes');
    const btnNo = document.getElementById('btn-first-time-no');
    
    if (btnYes) btnYes.addEventListener('click', () => handleOnboardingChoice(true));
    if (btnNo) btnNo.addEventListener('click', () => handleOnboardingChoice(false));
  }
}

function handleOnboardingChoice(isFirstTime) {
  localStorage.setItem('votewise_visited', 'true');
  const onboardingZone = document.getElementById('onboarding-zone');
  if (onboardingZone) {
    onboardingZone.style.display = 'none';
  }
  
  if (isFirstTime) {
    // Navigate to AI Saathi with pre-filled context
    document.getElementById('tab-chat')?.click();
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
      chatInput.value = "I am a first time voter. How do I register?";
      document.getElementById('send-btn')?.click();
    }
  }
}
