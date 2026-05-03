/**
 * Gemini Service
 * Google Gemini AI API integration for the election assistant.
 */

import { GoogleGenAI } from '@google/genai';
import { buildSystemInstruction } from '../logic/promptBuilder.js';
import { handleError } from '../validation/errorHandler.js';

let aiClient = null;

export function initGemini(apiKey) {
  if (!apiKey) {
    console.warn('[GeminiService] No API key provided.');
    return false;
  }
  try {
    aiClient = new GoogleGenAI({ apiKey });
    return true;
  } catch (error) {
    handleError(error, 'Gemini initialization');
    return false;
  }
}

export function isGeminiReady() {
  return aiClient !== null;
}

/**
 * Send a message to Gemini and get a response.
 * @param {string} userMessage
 * @param {Array} history
 * @param {object} userProfile
 */
export async function sendMessage(userMessage, history = [], userProfile = null) {
  if (!aiClient) {
    throw new Error('Gemini is not initialized. Please provide an API key.');
  }

  const systemInstruction = buildSystemInstruction(userProfile);

  try {
    const model = aiClient.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      systemInstruction: { parts: [{ text: systemInstruction }] }
    });

    const result = await model.generateContent({
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] },
      ],
      generationConfig: {
        maxOutputTokens: 1024,
        temperature: 0.3,
        topP: 0.8,
      },
    });

    const text = result?.response?.text();
    if (!text) throw new Error('Empty response from Gemini.');
    return text;
  } catch (error) {
    const handled = handleError(error, 'Gemini sendMessage');
    throw new Error(handled.userMessage);
  }
}

export function getApiKeyFromEnv() {
  return import.meta.env?.VITE_GEMINI_API_KEY || null;
}
