/**
 * Footer Component
 * Renders a comprehensive, premium 4-column footer with branding, 
 * navigation, resources, and contact/legal information.
 */

import { updateUI, getCurrentLanguage } from '../logic/languageController.js';

export function renderFooter() {
  const root = document.getElementById('app-footer');
  if (!root) return;

  root.innerHTML = `
    <footer class="footer-premium">
      <div class="container footer-grid">
        <!-- Column 1: Branding -->
        <div class="footer-col brand-col">
          <div class="footer-logo">VoteWise</div>
          <p class="footer-mission" data-t="footer_mission">
            Empowering every Indian citizen with nonpartisan, AI-assisted election education. 
            Built to strengthen democracy through awareness.
          </p>
          <div class="footer-socials">
            <span class="social-placeholder">Twitter</span>
            <span class="social-placeholder">LinkedIn</span>
            <span class="social-placeholder">GitHub</span>
          </div>
        </div>

        <!-- Column 2: Navigation -->
        <div class="footer-col">
          <h4 class="footer-heading" data-t="footer_platform">Platform</h4>
          <ul class="footer-links">
            <li><button class="footer-link-btn" onclick="document.getElementById('tab-home').click()" data-t="nav_home">Home</button></li>
            <li><button class="footer-link-btn" onclick="document.getElementById('tab-chat').click()" data-t="nav_chat">Saathi AI</button></li>
            <li><button class="footer-link-btn" onclick="document.getElementById('tab-timeline').click()" data-t="nav_timeline">Timeline</button></li>
            <li><button class="footer-link-btn" onclick="document.getElementById('tab-booth').click()" data-t="nav_booth">My Booth</button></li>
          </ul>
        </div>

        <!-- Column 3: Resources -->
        <div class="footer-col">
          <h4 class="footer-heading">ECI Resources</h4>
          <ul class="footer-links">
            <li><a href="https://eci.gov.in" target="_blank" rel="noopener">Official ECI Portal</a></li>
            <li><a href="https://voters.eci.gov.in" target="_blank" rel="noopener">Voter Service Portal</a></li>
            <li><a href="https://electoralsearch.eci.gov.in/" target="_blank" rel="noopener">Electoral Search</a></li>
            <li><a href="https://cvigil.eci.gov.in/" target="_blank" rel="noopener">cVIGIL Reporter</a></li>
          </ul>
        </div>

        <!-- Column 4: Contact & Legal -->
        <div class="footer-col">
          <h4 class="footer-heading">Support</h4>
          <div class="helpline-block">
            <span class="helpline-label">Voter Helpline</span>
            <span class="helpline-number">1950</span>
          </div>
          <ul class="footer-links legal-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Cookie Policy</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container footer-bottom-flex">
          <p class="copyright">&copy; 2024 VoteWise India. All rights reserved.</p>
          <p class="disclaimer">Independent educational initiative. Not affiliated with the ECI.</p>
        </div>
      </div>
    </footer>
  `;

  // Apply current language translations
  updateUI(getCurrentLanguage());
}
