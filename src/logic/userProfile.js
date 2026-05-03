/**
 * User Profile State
 * Typed interface for user context used across the assistant.
 */

/** 
 * Creates a default profile for new users. 
 * @returns {object}
 */
export function createDefaultProfile() {
  return {
    voterType: null,     // 'first-time' | 'registered' | 'moved' | 'learning'
    stateCode: null,     // e.g. 'MH', 'UP'
    primaryNeed: null,   // 'register' | 'polling' | 'ballot' | 'timeline' | 'general'
    onboardingComplete: false,
    sessionId: generateSessionId(),
    createdAt: Date.now(),
  };
}

/** 
 * Update profile with partial values. 
 * @param {object} profile
 * @param {object} updates
 * @returns {object}
 */
export function updateProfile(profile, updates) {
  return { ...profile, ...updates };
}

/** 
 * Check if profile has enough context for personalized responses. 
 * @param {object} profile
 * @returns {boolean}
 */
export function hasMinimalContext(profile) {
  return profile.voterType !== null && profile.stateCode !== null;
}

/** 
 * Get a human-readable summary of the user's context for prompt injection. 
 * @param {object} profile
 * @returns {string}
 */
export function getContextSummary(profile) {
  const parts = [];
  if (profile.voterType) {
    const labels = {
      'first-time': 'a first-time voter',
      'registered': 'an already registered voter',
      'moved': 'a voter who recently moved',
      'learning': 'someone learning about elections',
    };
    parts.push(`The user is ${labels[profile.voterType] || profile.voterType}.`);
  }
  if (profile.stateCode) {
    parts.push(`They are located in ${profile.stateCode}.`);
  }
  if (profile.primaryNeed) {
    const needs = {
      'register': 'They need help with voter registration.',
      'polling': 'They want to find their polling place.',
      'ballot': 'They want to understand what will be on their ballot.',
      'timeline': 'They want to understand the election timeline.',
      'general': 'They have general questions about the election process.',
    };
    parts.push(needs[profile.primaryNeed] || '');
  }
  return parts.join(' ');
}

/**
 * Generates a unique session ID.
 */
function generateSessionId() {
  return `session_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
