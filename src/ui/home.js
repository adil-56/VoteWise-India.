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
      <div class="container hero-container">
        <div class="hero-content">
          <h1 class="hero-headline" data-t="hero_title">Empowering Bharat's Democracy <br class="desktop-only">through Digital Clarity.</h1>
          <p class="hero-subheading" data-t="hero_subtitle">Your AI-powered guide to navigating Indian elections with confidence. Nonpartisan, accurate, and accessible to every citizen.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" onclick="document.getElementById('tab-chat').click()" data-t="hero_cta_primary">Start Learning</button>
            <a href="https://voters.eci.gov.in" target="_blank" class="btn btn-secondary ghost-white" data-t="hero_cta_secondary">Official ECI Portal ↗</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Zone 2: Stats Row -->
    <section class="zone-2-stats">
      <div class="container">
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
      </div>
    </section>

    <!-- Zone 3: The Voter's Roadmap (Process Focus) -->
    <section class="zone-3-journey">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Step-by-Step Voter Roadmap</h2>
          <p class="section-subtitle">Navigate the election cycle with precision and ease.</p>
        </div>
        <div class="journey-flow">
          <div class="journey-step card interactive" onclick="document.getElementById('tab-chat').click()">
            <div class="step-badge">Phase 01</div>
            <h3 class="step-title">Electoral Enrollment</h3>
            <p class="step-desc">Verify your name on the roll. Ensure your EPIC card is valid or apply for a fresh registration.</p>
          </div>
          <div class="journey-step card interactive" onclick="document.getElementById('tab-timeline').click()">
            <div class="step-badge">Phase 02</div>
            <h3 class="step-title">Process Tracking</h3>
            <p class="step-desc">Track election phases from MCC announcement to results day in your specific region.</p>
          </div>
          <div class="journey-step card interactive" onclick="document.getElementById('tab-booth').click()">
            <div class="step-badge">Phase 03</div>
            <h3 class="step-title">Polling Day Ready</h3>
            <p class="step-desc">Locate your exact booth and prepare the valid photo IDs accepted by the ECI for voting.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Zone 4: Digital Intelligence Toolkit (Feature Focus) -->
    <section class="zone-4-tools">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Digital Intelligence Toolkit</h2>
          <p class="section-subtitle">Advanced tools to assist your democratic participation.</p>
        </div>
        <div class="tools-grid">
          <div class="tool-card card interactive" onclick="document.getElementById('tab-chat').click()">
            <div class="tool-header">
              <span class="tool-icon">✨</span>
              <span class="badge">GPT-4o Power</span>
            </div>
            <h3 class="tool-title">AI Saathi</h3>
            <p class="tool-desc">Instant, multilingual answers to complex election questions based on verified data.</p>
          </div>
          <div class="tool-card card interactive" onclick="document.getElementById('tab-timeline').click()">
            <div class="tool-header">
              <span class="tool-icon">⏳</span>
              <span class="badge">Live Tracking</span>
            </div>
            <h3 class="tool-title">Smart Timeline</h3>
            <p class="tool-desc">A dynamic countdown and phase-tracker for the ongoing election cycle across India.</p>
          </div>
          <div class="tool-card card interactive" onclick="document.getElementById('tab-booth').click()">
            <div class="tool-header">
              <span class="tool-icon">📍</span>
              <span class="badge">GIS Enabled</span>
            </div>
            <h3 class="tool-title">Booth Locator</h3>
            <p class="tool-desc">Pinpoint your exact polling station using your EPIC number or personal details.</p>
          </div>
          <div class="tool-card card interactive" onclick="document.getElementById('tab-chat').click()">
            <div class="tool-header">
              <span class="tool-icon">📜</span>
              <span class="badge">Interactive</span>
            </div>
            <h3 class="tool-title">EVM Walkthrough</h3>
            <p class="tool-desc">Learn how to cast your vote securely using Electronic Voting Machines and VVPAT.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Zone 5: Civic Insights & Data -->
    <section class="zone-5-insights">
      <div class="container">
        <div class="insights-layout">
          <div class="insight-content">
            <h2 class="section-title">India by the Numbers</h2>
            <p class="section-subtitle">The scale of the world's largest democratic exercise is unparalleled.</p>
            <ul class="insight-list">
              <li><strong>12.5 Million+</strong> Polling officials working across 1 Million booths.</li>
              <li><strong>5.5 Million+</strong> EVMs used to record every single vote securely.</li>
              <li><strong>1.8 Million+</strong> VVPAT machines ensuring total paper-trail transparency.</li>
            </ul>
          </div>
          <div class="insight-viz">
            <div class="viz-card card">
              <div class="viz-header">Voter Participation (2009-2019)</div>
              <div class="bar-chart">
                <div class="bar" style="--h: 58%"><span>2009</span></div>
                <div class="bar" style="--h: 66%"><span>2014</span></div>
                <div class="bar highlight" style="--h: 67%"><span>2019</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Zone 6: Myth vs Fact (Civic Awareness) -->
    <section class="zone-6-awareness">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Myth vs. Fact</h2>
          <p class="section-subtitle">Fighting misinformation with verified election facts.</p>
        </div>
        <div class="awareness-grid">
          <div class="awareness-card card">
            <div class="awareness-type myth">Myth</div>
            <p class="awareness-text">"EVMs can be hacked via Bluetooth or Wi-Fi."</p>
            <div class="awareness-divider"></div>
            <div class="awareness-type fact">Fact</div>
            <p class="awareness-text">EVMs are standalone machines with no wireless capabilities. They are physically sealed and guarded by multi-party representatives.</p>
          </div>
          <div class="awareness-card card">
            <div class="awareness-type myth">Myth</div>
            <p class="awareness-text">"I can vote if I only have a Voter ID card."</p>
            <div class="awareness-divider"></div>
            <div class="awareness-type fact">Fact</div>
            <p class="awareness-text">Your name must be on the Electoral Roll. Even if you have an ID card, you cannot vote if your name is missing from the list.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Zone 7: Trust Bar -->
    <section class="zone-7-trust">
      <div class="container">
        <p class="trust-message">An Independent Initiative for a Stronger Democracy.</p>
        <div class="trust-chips">
          <span class="trust-chip">Verified ECI Data</span>
          <span class="trust-chip">Nonpartisan Content</span>
          <span class="trust-chip">Privacy Focused</span>
          <span class="trust-chip">Accessible Design</span>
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
