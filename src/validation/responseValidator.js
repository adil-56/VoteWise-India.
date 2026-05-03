/**
 * Response Validator
 * Checks AI responses for quality, safety, and hallucination markers.
 */

const BLOCKED_PHRASES = [
  'vote for',
  'you should support',
  'the best candidate is',
  'I recommend voting',
  'don\'t vote for',
];

const HALLUCINATION_MARKERS = [
  'as an AI, I',
  'I don\'t have access to',
  'I cannot browse the internet',
];

/** Validate a Gemini response before showing to user. */
export function validateResponse(response) {
  if (!response || typeof response !== 'string') {
    return {
      valid: false,
      reason: 'Empty or invalid response received.',
      filtered: getFallbackResponse(),
    };
  }

  if (response.trim().length === 0) {
    return {
      valid: false,
      reason: 'Empty response.',
      filtered: getFallbackResponse(),
    };
  }

  // Check for partisan content
  const lowerResponse = response.toLowerCase();
  const partisanMatch = BLOCKED_PHRASES.find((phrase) =>
    lowerResponse.includes(phrase)
  );
  if (partisanMatch) {
    return {
      valid: false,
      reason: `Response contains potentially partisan content: "${partisanMatch}"`,
      filtered: 'I\'m designed to be non-partisan. I can help you understand the election process, candidates\' policy positions, and how to research your choices — but I won\'t recommend who to vote for. That\'s your decision!',
    };
  }

  // Check for AI self-reference hallucinations
  const hallucinationMatch = HALLUCINATION_MARKERS.find((marker) =>
    lowerResponse.includes(marker.toLowerCase())
  );
  if (hallucinationMatch) {
    // Don't block, just flag — these aren't harmful
    return { valid: true, flagged: true, reason: 'AI self-reference detected', filtered: response };
  }

  return { valid: true, flagged: false, reason: null, filtered: response };
}

/** Fallback response when AI fails or is blocked. */
export function getFallbackResponse() {
  return 'I\'m having trouble generating a detailed response right now. You can try asking your question differently, or check out the Timeline tab for step-by-step guidance. For official registration and name searches, please visit the ECI portal at voters.eci.gov.in.';
}
