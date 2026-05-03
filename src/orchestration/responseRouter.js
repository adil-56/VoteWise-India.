/**
 * Response Router
 * Determines which service should handle a user query.
 *
 * Routing priority:
 * 1. FAQ match (instant, no API cost)
 * 2. Civic API (address-based lookups)
 * 3. Gemini AI (explanation, guidance, general questions)
 */

import { findMatchingFAQs } from '../data/faqData.js';

/** Route types. */
export const RouteType = {
  FAQ: 'faq',
  CIVIC: 'civic',
  GEMINI: 'gemini',
};

/** Keywords that indicate a Civic API query. */
const CIVIC_KEYWORDS = [
  'polling place', 'where do i vote', 'voting location',
  'find my polling', 'election date', 'upcoming election',
  'where is my poll',
];

/** Keywords that indicate an address-based lookup. */
const ADDRESS_PATTERNS = /\d+\s+[\w\s]+(?:st|street|ave|avenue|blvd|boulevard|rd|road|dr|drive|ln|lane|way|ct|court)/i;

/**
 * Route a user query to the appropriate handler.
 * @param {string} query - Cleaned user input
 * @returns {{ route: string, data: any }} Route decision with supporting data
 */
export function routeQuery(query) {
  const normalizedQuery = query.toLowerCase().trim();

  // 1. Check for FAQ matches first (free, instant)
  const faqMatches = findMatchingFAQs(query);
  if (faqMatches.length > 0 && faqMatches[0].score >= 1) {
    return {
      route: RouteType.FAQ,
      data: { matches: faqMatches, topMatch: faqMatches[0] },
    };
  }

  // 2. Check for Civic API queries (address lookups, polling places)
  const isCivicQuery = CIVIC_KEYWORDS.some((kw) => normalizedQuery.includes(kw));
  const hasAddress = ADDRESS_PATTERNS.test(query);
  if (isCivicQuery || hasAddress) {
    return {
      route: RouteType.CIVIC,
      data: { hasAddress, faqContext: faqMatches },
    };
  }

  // 3. Default to Gemini AI
  return {
    route: RouteType.GEMINI,
    data: { faqContext: faqMatches },
  };
}

/**
 * Get a description of why this route was chosen (for debugging/logging).
 * @param {{ route: string, data: any }} routeResult
 * @returns {string}
 */
export function describeRoute(routeResult) {
  switch (routeResult.route) {
    case RouteType.FAQ:
      return `FAQ match: "${routeResult.data.topMatch.question}" (score: ${routeResult.data.topMatch.score})`;
    case RouteType.CIVIC:
      return `Civic API: ${routeResult.data.hasAddress ? 'address detected' : 'polling/election keyword detected'}`;
    case RouteType.GEMINI:
      return 'Gemini AI: general election education query';
    default:
      return 'Unknown route';
  }
}
