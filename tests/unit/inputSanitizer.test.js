import { describe, it, expect } from 'vitest';
import { sanitizeInput, stripHtml, escapeHtml } from '../../src/validation/inputSanitizer.js';

describe('Input Sanitizer', () => {
  describe('sanitizeInput', () => {
    it('accepts valid input', () => {
      const result = sanitizeInput('How do I register to vote?');
      expect(result.valid).toBe(true);
      expect(result.cleaned).toBe('How do I register to vote?');
      expect(result.error).toBeNull();
    });

    it('rejects empty string', () => {
      const result = sanitizeInput('');
      expect(result.valid).toBe(false);
      expect(result.error).toContain('Please type');
    });

    it('rejects whitespace-only input', () => {
      const result = sanitizeInput('   ');
      expect(result.valid).toBe(false);
    });

    it('rejects non-string input', () => {
      const result = sanitizeInput(42);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('string');
    });

    it('strips HTML tags', () => {
      const result = sanitizeInput('Hello <script>alert("xss")</script> world');
      expect(result.valid).toBe(true);
      expect(result.cleaned).toBe('Hello alert("xss") world');
    });

    it('trims whitespace', () => {
      const result = sanitizeInput('  hello world  ');
      expect(result.valid).toBe(true);
      expect(result.cleaned).toBe('hello world');
    });

    it('collapses multiple whitespace', () => {
      const result = sanitizeInput('hello    world');
      expect(result.valid).toBe(true);
      expect(result.cleaned).toBe('hello world');
    });

    it('rejects input exceeding max length', () => {
      const longInput = 'a'.repeat(1001);
      const result = sanitizeInput(longInput);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('too long');
    });
  });

  describe('stripHtml', () => {
    it('removes HTML tags', () => {
      expect(stripHtml('<b>bold</b>')).toBe('bold');
      expect(stripHtml('<div class="test">text</div>')).toBe('text');
    });

    it('preserves text without HTML', () => {
      expect(stripHtml('plain text')).toBe('plain text');
    });
  });

  describe('escapeHtml', () => {
    it('escapes special characters', () => {
      expect(escapeHtml('<script>')).toBe('&lt;script&gt;');
      expect(escapeHtml('"quotes"')).toBe('&quot;quotes&quot;');
      expect(escapeHtml("it's")).toBe("it&#039;s");
      expect(escapeHtml('a & b')).toBe('a &amp; b');
    });
  });
});
