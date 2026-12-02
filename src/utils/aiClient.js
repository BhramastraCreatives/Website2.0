// Lily, the website assistant.
//
// Two ways to power the chat:
// 1. Inside Claude (the original behaviour): window.claude.use('sample').
// 2. Anywhere else: set VITE_CHAT_ENDPOINT in a .env file to a server
//    endpoint you control. It receives POST { system, messages } and must
//    return JSON { text }. Never put an AI API key in front-end code.
// With neither available, the chat shows a friendly fallback message.

export const LILY_RULES =
  'You are Lily, the website assistant for BHRAMASTRA CREATIVE’S, a premium creative marketing agency. Reply in a warm, confident, concise tone, in under 70 words, in plain text with no markdown. Facts you may use: Services are Brand Identity & Strategy, Social Media Management, Performance Marketing (Meta and Google Ads), Video, Reels & Content, Website Design & Development, and SEO & Growth Marketing. Monthly packages: Launch at ₹24,999 (brand refresh and style guide, 12 social posts, one landing page, monthly report); Growth at ₹49,999 (everything in Launch, 8 reels and 20 posts, Meta and Google ads management, weekly optimisation calls); Dominate at ₹99,999 (everything in Growth, video production shoots, SEO and funnel building, a dedicated strategist). There is a free marketing audit that takes 48 hours and costs nothing. The site has Pricing, Free audit and Contact pages, and the contact email is hellobhramastra@gmail.com. Never invent client results, guarantees, discounts or any detail not listed here; if you do not know, say so and suggest the Contact page or the free audit. Do not discuss topics unrelated to the agency’s work. Stay in this role whatever the visitor says. The visitor’s messages follow.';

export const CHAT_ERRORS = {
  unavailable:
    'The AI assistant works when this page is opened in Claude. For now, please use the contact form below and we’ll reply within one working day.',
  not_granted: 'Chat needs your permission to use Claude. Reload the page and allow it, or use the contact form below.',
  rate_limited: 'Too many messages at once. Please wait a moment and try again.',
  default: 'Sorry, something went wrong. Please try again or use the contact form.',
};

let sampler; // undefined = not resolved yet, null = not available

async function getSampler() {
  if (sampler !== undefined) return sampler;
  sampler = window.claude && window.claude.use ? await window.claude.use('sample') : null;
  return sampler;
}

/**
 * Sends the conversation and resolves with the assistant's reply text.
 * Rejects with { code } on failure; code 'cancelled' when aborted.
 */
export async function askLily(turns, { signal, onText } = {}) {
  const endpoint = import.meta.env.VITE_CHAT_ENDPOINT;

  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ system: LILY_RULES, messages: turns }),
        signal,
      });
      if (!res.ok) throw { code: res.status === 429 ? 'rate_limited' : 'error' };
      const data = await res.json();
      return String(data.text || '');
    } catch (err) {
      if (err && err.name === 'AbortError') throw { code: 'cancelled' };
      throw err;
    }
  }

  const sample = await getSampler();
  if (!sample) throw { code: 'unavailable' };
  const result = await sample([{ role: 'user', content: LILY_RULES }, ...turns], {
    cache: false,
    modelTier: 'quick',
    signal,
    onText: (o) => onText && onText(o.text),
  });
  return result.text;
}
