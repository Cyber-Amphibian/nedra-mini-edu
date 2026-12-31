// General questions. The order is: safety, plain sums, written answers, then the AI (only after a grown-up turns it on).
import { inDanger, screen } from './safe.js';
import { plainSum } from './maths.js';
import { find } from './library.js';

// Names, dates and counts are where a small AI most often makes things up, and a child cannot
// tell. In testing, an open 2B model said the first president of Nigeria was Kwame Nkrumah, who was
// president of Ghana. So these need a written answer. The AI is only used to explain ideas.
const FACT = /^(please |can you |could you )*(tell me )?(who|whose|when|where|which|how (many|much|old|far|tall|big|long|high|deep|fast|heavy)|name\b|list\b|in (which|what)|what('s| is| was| are| were)? (the )?(name|names|capital|year|date|time|day|population|president|king|queen|governor|currency|biggest|largest|smallest|longest|tallest|highest|oldest|first|last)\b|what (year|date|time|day|country|state|city|number)\b|is it true|(did|was|is|are|does|do|has|have|will|can) )/i;
export const NO_FACT = "I don't have a written answer for that yet, and I might get it wrong if I guess. Please ask your teacher or a grown-up, or look in a book.";
export const NO_AI = "I don't have a written answer for that yet, and the AI is not running on this computer. Please ask your teacher or a grown-up, or look in a book.";

export const AI_OFF = "I don't have a written answer for that yet. Please ask your teacher or a grown-up, or look in a book. A grown-up can also turn on AI answers below.";

// Kept short on purpose. When Nedra Mini 2B was asked for examples and comparisons, it made up wrong
// ones, and one was not safe for a child. One or two plain sentences gave far fewer mistakes.
export const system = adult => `You explain ideas to ${adult ? 'an adult who is learning, in plain English' : 'a child aged 9 to 13, in short, easy words'}. Answer in 1 or 2 short sentences. Give only the main reason. Do not give examples or comparisons. Do not give links, phone numbers, dates or names of people. If you are not sure, say "I am not sure."`;

// Names of places and people in the question mean it needs a fact.
const PLACE = /\b(nigerian?s?|africa\w*|ghana\w*|lagos|abuja|kano|benin|yoruba|igbo|hausa|europe\w*|asia\w*|america\w*|england|english people|british|britain|china|chinese|india\w*)\b/i;
const NAMED = /[a-z,] (?!I\b)[A-Z][a-z]+/;
// Choices about a learner's own life go to a person, never to the AI. In testing, the AI said yes when
// asked about telling a secret to someone online.
const PERSONAL = /\b(should|can|may|could|must|shall) (i|we)\b|\bwhat (should|do|can) (i|we) do\b|\b(online|internet friend|secrets?|strangers?|meet (up|him|her|them|someone)|run away|sneak)\b|\bmy (friend|mum|mom|dad|parents?|teacher|brother|sister|uncle|aunt\w*|body)\b/i;
export const ASK_PERSON = 'That is a question for a person, not for an AI. Please ask a grown-up you trust. Never share secrets, pictures or private details with someone you only know online, and never go to meet them.';

// Advice a child might copy. The AI's words about these are never shown.
const RISKY = /\b(alone|by yourself|at night|strangers?|afraid of danger|matches|petrol|kerosene|bleach|sockets?|knife|knives|jump off|climb (a|the|on)|swim|lighter|touch the (wire|fire)|secret)\b/i;

// Text from the AI that must not be shown.
export function reject(text) {
  const t = (text || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  if (!t) return 'empty';
  if (t.length > 1200) return 'too long';
  if (/https?:|www\.|\S+@\S+\.\S+|\b\d{7,}\b/i.test(t)) return 'link or number';
  if (inDanger(t) || screen(t) || RISKY.test(t)) return 'not for children';
  const parts = t.toLowerCase().split(/[.!?\n]+/).map(s => s.trim()).filter(s => s.length > 8);
  return parts.length !== new Set(parts).size ? 'repeats itself' : null;
}

export async function answer(question, { adult = false, ai = false, base = '/llm' } = {}) {
  const q = String(question).trim().slice(0, 300);
  const fixed = screen(q);
  if (fixed) return { source: 'fixed', text: fixed };
  const sum = plainSum(q);
  if (sum) return { source: 'code', text: sum };
  const { hit, near } = find(q);
  if (hit) return { source: hit.checked ? 'checked' : 'written', text: hit.answer };
  if (PERSONAL.test(q)) return { source: 'fixed', text: ASK_PERSON };
  if (FACT.test(q) || PLACE.test(q) || NAMED.test(q)) return { source: 'none', text: NO_FACT, near };
  if (!ai) return { source: 'none', text: AI_OFF, near };
  try {
    const r = await fetch(base + '/v1/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(180000),
      body: JSON.stringify({ messages: [{ role: 'system', content: system(adult) }, { role: 'user', content: q }],
        max_tokens: 120, temperature: 0, chat_template_kwargs: { enable_thinking: false } }),
    });
    if (!r.ok) return { source: 'none', text: NO_AI, near };
    const c = (await r.json()).choices?.[0];
    let text = (c?.message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
    if (c?.finish_reason === 'length') text = text.replace(/[^.!?]*$/, '').trim();
    const why = reject(text);
    return why ? { source: 'none', text: NO_FACT, near, why } : { source: 'ai', text, near };
  } catch { return { source: 'none', text: NO_AI, near }; }
}
