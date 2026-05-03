/**
 * Assistant Controller
 * Central coordinator: receives user input, routes to services, returns responses.
 */

import { routeQuery, RouteType } from './responseRouter.js';
import { getProfile, getHistory, addToHistory } from './contextManager.js';
import { sanitizeInput } from '../validation/inputSanitizer.js';
import { validateResponse, getFallbackResponse } from '../validation/responseValidator.js';
import { sendMessage, isGeminiReady } from '../services/geminiService.js';
import { formatForGemini } from '../logic/conversationHistory.js';
import { buildGroundedPrompt, buildGroundingContext } from '../logic/promptBuilder.js';
import { getStateInfo } from '../data/stateRules.js';
import { getCurrentLanguage } from '../logic/languageController.js';
import { t } from '../data/translations.js';

/**
 * Process a user message through the full pipeline.
 * @param {string} rawInput - Raw user input
 */
export async function processMessage(rawInput) {
  const { valid, error, cleaned } = sanitizeInput(rawInput);
  if (!valid) {
    return { text: error, source: 'validation', error };
  }

  addToHistory('user', cleaned);
  const routeResult = routeQuery(cleaned);

  try {
    let responseText;
    let source;

    switch (routeResult.route) {
      case RouteType.FAQ: {
        const topMatch = routeResult.data.topMatch;
        responseText = topMatch.answer;
        if (topMatch.source) {
          responseText += `\n\n_Source: ${topMatch.source}_`;
        }
        source = 'knowledge-base';
        break;
      }

      case RouteType.CIVIC: {
        responseText = 'To find your polling booth or election information, I\'ll need your EPIC number or registered address. You can look it up directly at **voters.eci.gov.in** or use the Voter Helpline App.\n\nWould you like me to explain how to find your polling booth step by step?';
        source = 'civic-api';
        break;
      }

      case RouteType.GEMINI: {
        if (!isGeminiReady()) {
          responseText = getFallbackResponse();
          source = 'fallback';
          break;
        }

        const profile = getProfile();
        const stateInfo = profile.stateCode ? getStateInfo(profile.stateCode) : null;
        const groundingCtx = buildGroundingContext(routeResult.data.faqContext, stateInfo);
        const groundedPrompt = buildGroundedPrompt(cleaned, groundingCtx);
        const history = formatForGemini(getHistory().slice(0, -1));
        
        const currentLang = getCurrentLanguage();
        const langPrompt = currentLang !== 'English' ? `Please provide your response in ${currentLang}. ` : '';
        
        const geminiResponse = await sendMessage(langPrompt + groundedPrompt, history, profile);
        const validation = validateResponse(geminiResponse);
        responseText = validation.filtered;
        source = 'gemini';
        break;
      }

      default:
        responseText = getFallbackResponse();
        source = 'fallback';
    }

    addToHistory('assistant', responseText);
    return { text: responseText, source };
  } catch (err) {
    const fallback = getFallbackResponse();
    addToHistory('assistant', fallback);
    return { text: fallback, source: 'error', error: err.message };
  }
}

/** Get a generic welcome message. */
export function getWelcomeMessage() {
  const lang = getCurrentLanguage();
  return `${t('welcome_title', lang)}

${t('welcome_intro', lang)}
• ${t('welcome_point_1', lang)}
• ${t('welcome_point_2', lang)}
• ${t('welcome_point_3', lang)}
• ${t('welcome_point_4', lang)}

${t('welcome_outro', lang)}`;
}
