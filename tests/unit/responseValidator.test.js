import { describe, it, expect } from 'vitest';
import { validateResponse, getFallbackResponse } from '../../src/validation/responseValidator.js';

describe('Response Validator', () => {
  it('accepts valid, neutral response', () => {
    const result = validateResponse('To register to vote, visit your state election website.');
    expect(result.valid).toBe(true);
    expect(result.flagged).toBe(false);
  });

  it('rejects null response', () => {
    const result = validateResponse(null);
    expect(result.valid).toBe(false);
    expect(result.filtered).toBe(getFallbackResponse());
  });

  it('rejects empty string', () => {
    const result = validateResponse('  ');
    expect(result.valid).toBe(false);
  });

  it('blocks partisan content', () => {
    const result = validateResponse('You should vote for the best candidate, Candidate X.');
    expect(result.valid).toBe(false);
    expect(result.filtered).toContain('non-partisan');
  });

  it('flags AI self-reference but allows it', () => {
    const result = validateResponse('As an AI, I can help you understand voting.');
    expect(result.valid).toBe(true);
    expect(result.flagged).toBe(true);
  });

  it('provides a fallback response', () => {
    const fallback = getFallbackResponse();
    expect(fallback).toContain('vote.gov');
    expect(fallback.length).toBeGreaterThan(20);
  });
});
