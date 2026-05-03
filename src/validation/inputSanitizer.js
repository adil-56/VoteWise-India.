/**
 * Input Sanitizer
 * Validates and cleans user input before processing.
 */

const MAX_INPUT_LENGTH = 1000;
const MIN_INPUT_LENGTH = 1;

/** Sanitize user input: trim, validate length, strip HTML. */
export function sanitizeInput(raw) {
  if (typeof raw !== 'string') {
    return { valid: false, error: 'Input must be a string.', cleaned: '' };
  }

  let cleaned = raw.trim();

  // Strip HTML tags to prevent XSS
  cleaned = stripHtml(cleaned);

  // Collapse multiple whitespace
  cleaned = cleaned.replace(/\s+/g, ' ');

  if (cleaned.length < MIN_INPUT_LENGTH) {
    return { valid: false, error: 'Please type a question or message.', cleaned: '' };
  }

  if (cleaned.length > MAX_INPUT_LENGTH) {
    return {
      valid: false,
      error: `Message is too long (${cleaned.length} characters). Please keep it under ${MAX_INPUT_LENGTH} characters.`,
      cleaned: cleaned.slice(0, MAX_INPUT_LENGTH),
    };
  }

  return { valid: true, error: null, cleaned };
}

/** Strip HTML tags from a string. */
export function stripHtml(text) {
  return text.replace(/<[^>]*>/g, '');
}

/** Escape special characters for safe HTML rendering. */
export function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}
