import { describe, it, expect } from 'vitest';
import {
  createDefaultProfile,
  updateProfile,
  hasMinimalContext,
  getContextSummary,
} from '../../src/logic/userProfile.js';
import {
  createHistory,
  addMessage,
  formatForGemini,
  getRecent,
  getMessageCount,
} from '../../src/logic/conversationHistory.js';

describe('User Profile', () => {
  it('creates a default profile with null values', () => {
    const profile = createDefaultProfile();
    expect(profile.voterType).toBeNull();
    expect(profile.stateCode).toBeNull();
    expect(profile.onboardingComplete).toBe(false);
    expect(profile.sessionId).toBeDefined();
  });

  it('updates profile immutably', () => {
    const original = createDefaultProfile();
    const updated = updateProfile(original, { voterType: 'first-time' });
    expect(updated.voterType).toBe('first-time');
    expect(original.voterType).toBeNull();
  });

  it('detects minimal context', () => {
    const noContext = createDefaultProfile();
    expect(hasMinimalContext(noContext)).toBe(false);

    const withContext = updateProfile(noContext, { voterType: 'first-time', stateCode: 'CA' });
    expect(hasMinimalContext(withContext)).toBe(true);
  });

  it('generates human-readable context summary', () => {
    const profile = {
      voterType: 'moved',
      stateCode: 'TX',
      primaryNeed: 'register',
    };
    const summary = getContextSummary(profile);
    expect(summary).toContain('recently moved');
    expect(summary).toContain('TX');
    expect(summary).toContain('registration');
  });
});

describe('Conversation History', () => {
  it('creates empty history', () => {
    const history = createHistory();
    expect(history).toEqual([]);
  });

  it('adds messages to history', () => {
    let history = createHistory();
    history = addMessage(history, 'user', 'Hello');
    history = addMessage(history, 'assistant', 'Hi there!');
    expect(getMessageCount(history)).toBe(2);
  });

  it('formats history for Gemini API', () => {
    let history = createHistory();
    history = addMessage(history, 'user', 'test');
    history = addMessage(history, 'assistant', 'response');
    const formatted = formatForGemini(history);
    expect(formatted[0].role).toBe('user');
    expect(formatted[1].role).toBe('model');
    expect(formatted[0].parts[0].text).toBe('test');
  });

  it('returns recent messages', () => {
    let history = createHistory();
    for (let i = 0; i < 10; i++) {
      history = addMessage(history, 'user', `msg ${i}`);
    }
    const recent = getRecent(history, 3);
    expect(recent.length).toBe(3);
    expect(recent[0].content).toBe('msg 7');
  });
});
