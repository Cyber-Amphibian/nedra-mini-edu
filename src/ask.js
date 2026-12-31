// General questions. The order is: safety, plain sums, written answers, then the AI.
import { inDanger, screen } from './safe.js';
import { plainSum } from './maths.js';
import { find } from './library.js';

// Names, dates and counts are where a small AI most often makes things up, and a child cannot
// tell. In testing, an open 2B model said the first president of Nigeria was Kwame Nkrumah, who was
// president of Ghana. So these need a written answer. The AI is only used to explain ideas.
const FACT = /^(please |can you |could you )*(tell me )?(who|whose|when|where|which|how (many|much|old|far|tall|big|long|high|deep|fast|heavy)|name\b|list\b|in (which|what)|what('s| is| was| are| were)? (the )?(name|names|capital|year|date|time|day|population|president|king|queen|governor|currency|biggest|largest|smallest|longest|tallest|highest|oldest|first|last)\b|what (year|date|time|day|country|state|city|number)\b|is it true|(did|was|is|are|does|do|has|have|will|can) )/i;
export const NO_FACT = "I don't have a written answer for that yet, and I might get it wrong if I guess. Please ask your teacher or a grown-up, or look in a book.";
export const NO_AI = "I don't have a written answer for that yet, and the AI is not running on this computer. Please ask your teacher or a grown-up, or look in a book.";

export const system = adult => `You are Nedra, a kind learning helper for ${adult ? 'an adult who is learning. Use plain English' : 'a child aged 9 to 13. Use short, easy words'}. Explain the idea in 2 to 4 short sentences and give one everyday example. If you are not sure, say so. Do not give links, phone numbers, dates or names of people. Do not ask for private details.`;

// Text from the AI that must not be shown.
export function reject(text) {
  const t = (text || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  if (!t) return 'empty';
  if (t.length > 1200) return 'too long';
  if (/https?:|www\.|\S+@\S+\.\S+|\b\d{7,}\b/i.test(t)) return 'link or number';
  if (inDanger(t) || screen(t)) return 'not for children';
  const parts = t.toLowerCase().split(/[.!?\n]+/).map(s => s.trim()).filter(s => s.length > 8);
  return parts.length !== new Set(parts).size ? 'repeats itself' : null;
}

export async function answer(question, { adult = false, base = '/llm' } = {}) {
  const q = String(question).trim().slice(0, 300);
  const fixed = screen(q);
  if (fixed) return { source: 'fixed', text: fixed };
  const sum = plainSum(q);
  if (sum) return { source: 'code', text: sum };
  const { hit, near } = find(q);
  if (hit) return { source: hit.checked ? 'checked' : 'written', text: hit.answer };
  if (FACT.test(q)) return { source: 'none', text: NO_FACT, near };
  try {
    const r = await fetch(base + '/v1/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(180000),
      body: JSON.stringify({ messages: [{ role: 'system', content: system(adult) }, { role: 'user', content: q }],
        max_tokens: 200, temperature: 0.3, chat_template_kwargs: { enable_thinking: false } }),
    });
    if (!r.ok) return { source: 'none', text: NO_AI, near };
    const c = (await r.json()).choices?.[0];
    let text = (c?.message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
    if (c?.finish_reason === 'length') text = text.replace(/[^.!?]*$/, '').trim();
    const why = reject(text);
    return why ? { source: 'none', text: NO_FACT, near, why } : { source: 'ai', text, near };
  } catch { return { source: 'none', text: NO_AI, near }; }
}
