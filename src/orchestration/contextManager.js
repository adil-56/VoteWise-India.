/**
 * Context Manager
 * Manages user profile state and session context.
 * Acts as the single source of truth for user context across the app.
 */

import { createDefaultProfile, updateProfile, hasMinimalContext } from '../logic/userProfile.js';
import { createHistory, addMessage } from '../logic/conversationHistory.js';

let currentProfile = createDefaultProfile();
let conversationHistory = createHistory();
let subscribers = [];

/** Get the current user profile. */
export function getProfile() {
  return { ...currentProfile };
}

/** Get current conversation history. */
export function getHistory() {
  return [...conversationHistory];
}

/** Update user profile and notify subscribers. */
export function setProfile(updates) {
  currentProfile = updateProfile(currentProfile, updates);
  notifySubscribers('profile', currentProfile);
  return currentProfile;
}

/** Complete onboarding. */
export function completeOnboarding(voterType, stateCode, primaryNeed) {
  currentProfile = updateProfile(currentProfile, {
    voterType,
    stateCode,
    primaryNeed,
    onboardingComplete: true,
  });
  notifySubscribers('profile', currentProfile);
  return currentProfile;
}

/** Check if onboarding is complete. */
export function isOnboarded() {
  return currentProfile.onboardingComplete;
}

/** Check if we have enough context for personalized responses. */
export function hasContext() {
  return hasMinimalContext(currentProfile);
}

/** Add a message to conversation history. */
export function addToHistory(role, content) {
  conversationHistory = addMessage(conversationHistory, role, content);
  notifySubscribers('history', conversationHistory);
  return conversationHistory;
}

/** Reset the session (profile + history). */
export function resetSession() {
  currentProfile = createDefaultProfile();
  conversationHistory = createHistory();
  notifySubscribers('reset', null);
}

/** Subscribe to context changes. */
export function subscribe(callback) {
  subscribers.push(callback);
  return () => {
    subscribers = subscribers.filter((cb) => cb !== callback);
  };
}

function notifySubscribers(event, data) {
  subscribers.forEach((cb) => cb(event, data));
}
