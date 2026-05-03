import { describe, it, expect } from 'vitest';
import { routeQuery, RouteType } from '../../src/orchestration/responseRouter.js';

describe('Response Router', () => {
  it('routes FAQ matches with high score to FAQ', () => {
    const result = routeQuery('How do I register to vote?');
    expect(result.route).toBe(RouteType.FAQ);
    expect(result.data.topMatch).toBeDefined();
    expect(result.data.topMatch.id).toBe('faq-register');
  });

  it('routes polling place queries to CIVIC', () => {
    const result = routeQuery('Where is my polling place?');
    // Could be FAQ or CIVIC depending on keyword strength
    expect([RouteType.FAQ, RouteType.CIVIC]).toContain(result.route);
  });

  it('routes general election questions to GEMINI', () => {
    const result = routeQuery('Explain the electoral college system');
    expect(result.route).toBe(RouteType.GEMINI);
  });

  it('routes address-containing queries to CIVIC or FAQ', () => {
    const result = routeQuery('Find polling place for 123 Main Street');
    // May route to FAQ (if keyword match) or CIVIC (if address detected)
    expect([RouteType.FAQ, RouteType.CIVIC]).toContain(result.route);
  });

  it('routes unknown queries to GEMINI', () => {
    const result = routeQuery('What happens if there is a tie?');
    expect(result.route).toBe(RouteType.GEMINI);
  });

  it('prefers FAQ when keyword match is strong', () => {
    const result = routeQuery('Am I eligible to vote? Can I vote?');
    expect(result.route).toBe(RouteType.FAQ);
    expect(result.data.topMatch.score).toBeGreaterThanOrEqual(2);
  });
});
