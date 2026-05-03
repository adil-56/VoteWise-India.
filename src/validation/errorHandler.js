/**
 * Error Handler
 * Centralized error handling with user-friendly, localized messages.
 */

import { t } from '../data/translations.js';
import { getCurrentLanguage } from '../logic/languageController.js';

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
  const lang = getCurrentLanguage();
  const keyMap = {
    [ErrorType.NETWORK]: 'err_network',
    [ErrorType.API_KEY]: 'err_api_key',
    [ErrorType.RATE_LIMIT]: 'err_rate_limit',
    [ErrorType.INVALID_INPUT]: 'err_invalid_input',
    [ErrorType.SERVICE_UNAVAILABLE]: 'err_service_unavailable',
    [ErrorType.UNKNOWN]: 'err_unknown',
  };
  
  const key = keyMap[errorType] || 'err_unknown';
  return t(key, lang);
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

/** 
 * Handle error: log and return user-friendly result.
 * @param {Error} error
 * @param {string} context
 */
export function handleError(error, context = '') {
  const type = classifyError(error);
  const userMessage = getUserMessage(type);

  console.error(`[VoteWise Error] ${context}:`, error);

  return { type, userMessage, original: error };
}
