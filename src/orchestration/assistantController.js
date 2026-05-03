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
 * @returns {Promise<{ text: string, source: string, error?: string }>}
 */
export async function processMessage(rawInput) {
  // 1. Sanitize input
  const { valid, error, cleaned } = sanitizeInput(rawInput);
  if (!valid) {
    return { text: error, source: 'validation', error };
  }

  // 2. Record user message
  addToHistory('user', cleaned);

  // 3. Route the query
  const routeResult = routeQuery(cleaned);

  try {
    let responseText;
    let source;

    switch (routeResult.route) {
      case RouteType.FAQ: {
        // Fast path: return pre-validated FAQ answer
        const topMatch = routeResult.data.topMatch;
        responseText = topMatch.answer;
        if (topMatch.source) {
          responseText += `\n\n_Source: ${topMatch.source}_`;
        }
        source = 'knowledge-base';
        break;
      }

      case RouteType.CIVIC: {
        // Civic API route: for now, guide user to use the lookup tool
        // (Full integration requires user address input UI)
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

        // Build grounding context
        const profile = getProfile();
        const stateInfo = profile.stateCode ? getStateInfo(profile.stateCode) : null;
        const groundingCtx = buildGroundingContext(routeResult.data.faqContext, stateInfo);
        const groundedPrompt = buildGroundedPrompt(cleaned, groundingCtx);

        // Send to Gemini
        const history = formatForGemini(getHistory().slice(0, -1)); // exclude the message we just added
        
        // Ensure Gemini responds in the current language
        const currentLang = getCurrentLanguage();
        const langPrompt = currentLang !== 'English' 
          ? `Please provide your response in ${currentLang}. ` 
          : '';
        
        const geminiResponse = await sendMessage(langPrompt + groundedPrompt, history, profile);

        // Validate response
        const validation = validateResponse(geminiResponse);
        responseText = validation.filtered;
        source = 'gemini';
        break;
      }

      default:
        responseText = getFallbackResponse();
        source = 'fallback';
    }

    // 4. Record assistant response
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
  if (lang === 'Hindi') {
    return `नमस्ते! 🙏 मैं वोटवाइज़ हूँ, भारतीय चुनावों के लिए आपका AI साथी।
    
मैं आपकी मदद कर सकता हूँ:
• मतदाता सूची में अपना नाम जांचने में
• EVM, VVPAT और NOTA को समझने में
• अपना मतदान केंद्र खोजने में
• अपने लोकतांत्रिक अधिकारों को जानने में

शुरू करने के लिए, आप मुझसे कोई भी प्रश्न पूछ सकते हैं!`;
  }
  
  if (lang === 'Telugu') {
    return `నమస్తే! 🙏 నేను ఓట్‌వైజ్, భారతీయ ఎన్నికల కోసం మీ AI సాథీ.
    
నేను మీకు సహాయం చేయగలను:
• ఓటర్ల జాబితాలో మీ పేరును తనిఖీ చేయడం
• EVM, VVPAT మరియు NOTAలను అర్థం చేసుకోవడం
• మీ పోలింగ్ బూత్‌ను కనుగొనడం
• మీ ప్రజాస్వామ్య హక్కులను తెలుసుకోవడం

ప్రారంభించడానికి, మీరు నన్ను ఏదైనా ప్రశ్న అడగవచ్చు!`;
  }

  return `Namaste! 🙏 I am VoteWise, your AI Saathi for Indian elections.

I can help you with:
• Checking your name on the voter list
• Understanding EVM, VVPAT, and NOTA
• Finding your polling booth
• Knowing your democratic rights

To get started, you can ask me a question, or tell me which state you are from so I can give you localized information!`;
}
