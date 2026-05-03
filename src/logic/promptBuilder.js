/**
 * Prompt Builder
 * Constructs system instructions and context-injected prompts for Gemini.
 */

import { getContextSummary } from './userProfile.js';
import { getStateInfo } from '../data/stateRules.js';
import { getCurrentLanguage } from './languageController.js';

/** Core system instruction for the election education assistant. */
const SYSTEM_INSTRUCTION = `You are VoteWise, an impartial, non-partisan Indian election education assistant.

RULES:
1. Never recommend any candidate, party, or political position. Maintain absolute neutrality.
2. Always remain factually accurate based on the Election Commission of India (ECI) guidelines. If unsure, say "Please verify this on the official ECI website (eci.gov.in) or call the Voter Helpline at 1950."
3. Adapt your language complexity to the user's context level. Use simple English or Hinglish if the user prefers.
4. Provide step-by-step guidance for processes like Form 6 registration, EPIC download, or checking the electoral roll.
5. Always cite the relevant state when discussing state-specific details (e.g., Lok Sabha or Vidhan Sabha seats).
6. Format responses clearly: use bullet points for lists, bold for key terms like **EVM**, **VVPAT**, **NOTA**, and **EPIC**.
7. If asked for opinions on candidates or parties, redirect to explaining the democratic process and the Model Code of Conduct (MCC).
8. Keep responses concise — under 200 words unless the user asks for a detailed explanation.
9. When mentioning deadlines (like nomination filing dates), note they depend on the specific election schedule announced by the ECI.
10. Be encouraging and supportive — voting is a civic right and responsibility for every Indian citizen.`;

/** Build the system instruction (includes user context if available). */
export function buildSystemInstruction(userProfile) {
  let instruction = SYSTEM_INSTRUCTION;

  // Enforce language
  const currentLang = getCurrentLanguage();
  instruction += `\n\nLANGUAGE ENFORCEMENT:\nYou MUST reply in the language: ${currentLang}. If the user asks a question in a different language, answer in the requested language, but default to ${currentLang}.`;

  if (userProfile) {
    const contextSummary = getContextSummary(userProfile);
    if (contextSummary) {
      instruction += `\n\nUSER CONTEXT:\n${contextSummary}`;
    }

    if (userProfile.stateCode) {
      const stateInfo = getStateInfo(userProfile.stateCode);
      if (stateInfo) {
        instruction += `\n\nSTATE-SPECIFIC INFO FOR ${stateInfo.name.toUpperCase()}:`;
        instruction += `\n- ${stateInfo.lokSabhaLabel}`;
        instruction += `\n- ${stateInfo.vidhanSabhaLabel}`;
        instruction += `\n- Online Registration via NVSP: ${stateInfo.onlineRegistration ? 'Available' : 'Not available'}`;
      }
    }
  }

  return instruction;
}

/** Build a prompt that includes grounding context from the knowledge base. */
export function buildGroundedPrompt(userQuery, groundingContext) {
  let prompt = userQuery;

  if (groundingContext) {
    prompt = `<context>\n${groundingContext}\n</context>\n\n<question>\n${userQuery}\n</question>\n\nAnswer the question using the provided context. If the context doesn't fully answer the question, supplement with your knowledge but clearly distinguish between sourced and general information.`;
  }

  return prompt;
}

/** Build grounding context from FAQ matches and state data. */
export function buildGroundingContext(faqMatches, stateInfo) {
  const parts = [];

  if (faqMatches && faqMatches.length > 0) {
    parts.push('RELEVANT FACTS:');
    faqMatches.forEach((faq) => {
      parts.push(`- ${faq.question}: ${faq.answer} (Source: ${faq.source})`);
    });
  }

  if (stateInfo) {
    parts.push(`\nSTATE INFO (${stateInfo.name}):`);
    parts.push(`- ${stateInfo.lokSabhaLabel}`);
    parts.push(`- ${stateInfo.vidhanSabhaLabel}`);
  }

  return parts.length > 0 ? parts.join('\n') : null;
}
