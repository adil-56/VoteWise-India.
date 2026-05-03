import { describe, it, expect } from 'vitest';
import { buildSystemInstruction, buildGroundedPrompt, buildGroundingContext } from '../../src/logic/promptBuilder.js';

describe('Prompt Builder', () => {
  describe('buildSystemInstruction', () => {
    it('returns base instruction when no profile provided', () => {
      const result = buildSystemInstruction(null);
      expect(result).toContain('VoteWise');
      expect(result).toContain('non-partisan');
      expect(result).not.toContain('USER CONTEXT');
    });

    it('includes user context when profile has voter type', () => {
      const profile = { voterType: 'first-time', stateCode: null, primaryNeed: null };
      const result = buildSystemInstruction(profile);
      expect(result).toContain('first-time voter');
    });

    it('includes state rules when state code is set', () => {
      const profile = { voterType: 'registered', stateCode: 'MH', primaryNeed: null };
      const result = buildSystemInstruction(profile);
      expect(result).toContain('MAHARASHTRA');
      expect(result).toContain('Lok Sabha');
      expect(result).toContain('Vidhan Sabha');
    });

    it('handles unknown state code gracefully', () => {
      const profile = { voterType: 'first-time', stateCode: 'XX', primaryNeed: null };
      const result = buildSystemInstruction(profile);
      expect(result).toContain('VoteWise');
      expect(result).not.toContain('STATE-SPECIFIC INFO');
    });
  });

  describe('buildGroundedPrompt', () => {
    it('returns raw query when no grounding context', () => {
      const result = buildGroundedPrompt('How do I vote?', null);
      expect(result).toBe('How do I vote?');
    });

    it('wraps query with context tags when grounding provided', () => {
      const result = buildGroundedPrompt('How do I vote?', 'Some context here');
      expect(result).toContain('<context>');
      expect(result).toContain('Some context here');
      expect(result).toContain('<question>');
      expect(result).toContain('How do I vote?');
    });
  });

  describe('buildGroundingContext', () => {
    it('returns null when no data provided', () => {
      const result = buildGroundingContext([], null);
      expect(result).toBeNull();
    });

    it('includes FAQ matches', () => {
      const faqs = [{ question: 'Test?', answer: 'Yes.', source: 'Test source' }];
      const result = buildGroundingContext(faqs, null);
      expect(result).toContain('RELEVANT FACTS');
      expect(result).toContain('Test?');
    });

    it('includes state info', () => {
      const stateInfo = {
        name: 'Maharashtra',
        lokSabhaLabel: '48 Lok Sabha Seats',
        vidhanSabhaLabel: '288 Assembly Seats',
        onlineRegistration: true,
      };
      const result = buildGroundingContext([], stateInfo);
      expect(result).toContain('Maharashtra');
      expect(result).toContain('48 Lok Sabha Seats');
    });
  });
});
