/**
 * Error Handler
 * Centralized error handling with user-friendly messages.
 */

/** Error types used across the application. */
export const ErrorType = {
  NETWORK: 'network',
  API_KEY: 'api_key',
  RATE_LIMIT: 'rate_limit',
  INVALID_INPUT: 'invalid_input',
  SERVICE_UNAVAILABLE: 'service_unavailable',
  UNKNOWN: 'unknown',
};

/** Map error to user-friendly message. */
export function getUserMessage(errorType) {
  const messages = {
    [ErrorType.NETWORK]: 'Unable to connect. Please check your internet connection and try again.',
    [ErrorType.API_KEY]: 'API key is missing or invalid. Please check your configuration.',
    [ErrorType.RATE_LIMIT]: 'Too many requests. Please wait a moment and try again.',
    [ErrorType.INVALID_INPUT]: 'Please enter a valid question or message.',
    [ErrorType.SERVICE_UNAVAILABLE]: 'This service is temporarily unavailable. Please try again later.',
    [ErrorType.UNKNOWN]: 'Something went wrong. Please try again.',
  };
  return messages[errorType] || messages[ErrorType.UNKNOWN];
}

/** Classify an error into an ErrorType. */
export function classifyError(error) {
  if (!error) return ErrorType.UNKNOWN;

  const message = (error.message || '').toLowerCase();
  const status = error.status || error.statusCode;

  if (message.includes('fetch') || message.includes('network') || message.includes('failed to fetch')) {
    return ErrorType.NETWORK;
  }
  if (status === 401 || status === 403 || message.includes('api key')) {
    return ErrorType.API_KEY;
  }
  if (status === 429 || message.includes('rate limit') || message.includes('quota')) {
    return ErrorType.RATE_LIMIT;
  }
  if (status === 503 || status === 500) {
    return ErrorType.SERVICE_UNAVAILABLE;
  }
  return ErrorType.UNKNOWN;
}

/** Handle error: log and return user-friendly result. */
export function handleError(error, context = '') {
  const type = classifyError(error);
  const userMessage = getUserMessage(type);

  console.error(`[VoteWise Error] ${context}:`, error);

  return { type, userMessage, original: error };
}
