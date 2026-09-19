// Gemini client shared by every language feature (listing text, requirement extraction,
// chat summaries, drafts, intent monitoring and the swap assistant).
// Photo and video verification deliberately do not use Gemini (too costly per call).

import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';

try {
  process.loadEnvFile(path.resolve('.env'));
} catch {
  // No .env file: rely on the real environment
}

export const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash';
export const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;
export { Type };

export class AiUnavailableError extends Error {
  constructor(message) {
    super(message);
    this.status = 503;
  }
}

function requireAi() {
  if (!ai) throw new AiUnavailableError('AI is not set up. Add GEMINI_API_KEY to the .env file in the project folder and restart the backend.');
}

export async function generateText(prompt) {
  requireAi();
  const response = await ai.models.generateContent({ model: GEMINI_MODEL, contents: prompt });
  return (response.text || '').trim();
}

export async function generateJson(prompt, schema) {
  requireAi();
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: { responseMimeType: 'application/json', responseSchema: schema }
  });
  return JSON.parse(response.text);
}

/**
 * Express helper: report AI failures without leaking provider internals
 */
export function aiErrorResponse(res, e) {
  if (e instanceof AiUnavailableError) return res.status(503).json({ success: false, error: e.message });
  console.error('[AI]', e.message);
  return res.status(502).json({ success: false, error: 'The AI service did not respond. Try again in a moment.' });
}
