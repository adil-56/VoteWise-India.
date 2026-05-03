/**
 * Conversation History Manager
 * Manages chat turns for multi-turn context with Gemini API.
 */

const MAX_HISTORY_TURNS = 20;

export function createHistory() {
  return [];
}

/** Add a message to history. */
export function addMessage(history, role, content) {
  const updated = [...history, { role, content, timestamp: Date.now() }];
  // Truncate to keep within context window limits
  if (updated.length > MAX_HISTORY_TURNS * 2) {
    return updated.slice(-MAX_HISTORY_TURNS * 2);
  }
  return updated;
}

/** Format history for Gemini API (alternating user/model turns). */
export function formatForGemini(history) {
  return history.map((msg) => ({
    role: msg.role === 'assistant' ? 'model' : msg.role,
    parts: [{ text: msg.content }],
  }));
}

/** Get the last N messages. */
export function getRecent(history, count = 6) {
  return history.slice(-count);
}

/** Clear all history. */
export function clearHistory() {
  return [];
}

/** Get message count. */
export function getMessageCount(history) {
  return history.length;
}
