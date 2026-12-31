// The AI part. An open model running on this computer rewords a worked answer that code has
// already solved. Its text is checked before a child sees it.

import { inDanger, screen } from './safe.js';

export function prompt(question, idea, ask) {
  return `You are a kind maths tutor for a child aged 9 to 13. Explain in short, simple English.
Question: ${question.q}
Correct answer: ${question.a}
Worked steps:
${question.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}
Main idea: ${idea}
${ask ? `The child asks: "${ask.slice(0, 200)}"\n` : ''}Explain it in 2 to 4 short sentences. Use only the numbers above. Talk only about this maths question.`;
}

const numbers = t => (t.replace(/(\d),(?=\d{3}\b)/g, '$1').match(/\d+(\.\d+)?/g) || []);

// Reject text that brings in a number which is not in the solved question, a sum that is wrong,
// a link, or something far too long. Small counting numbers (0 to 4) are allowed.
export function check(text, question) {
  const t = (text || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  if (!t) return { ok: false, why: 'empty' };
  if (t.length > 700) return { ok: false, why: 'too long' };
  if (/https?:|www\./i.test(t) || inDanger(t)) return { ok: false, why: 'not about the sum' };
  const known = new Set(numbers([question.q, question.a, ...question.steps].join(' ')));
  const extra = numbers(t).find(n => !known.has(n) && +n > 4);
  if (extra) return { ok: false, why: `unknown number ${extra}` };
  for (const m of t.matchAll(/(?<![\d/.+×÷*x-]\s*)(\d+)\s*([+\-−×x*÷])\s*(\d+)\s*(?:=|is|equals|makes)\s*(\d+)(?![\d/])/gi)) {
    const [a, b, c] = [+m[1], +m[3], +m[4]];
    const v = m[2] === '+' ? a + b : /[-−]/.test(m[2]) ? a - b : m[2] === '÷' ? a / b : a * b;
    if (v !== c) return { ok: false, why: `wrong sum ${m[0]}` };
  }
  return { ok: true, text: t };
}

export async function modelReady(base = '/llm') {
  try { return (await fetch(base + '/health', { signal: AbortSignal.timeout(1500) })).ok; } catch { return false; }
}

// Always returns something true: the model's wording if it passes the check, else the worked steps.
export async function explain(question, idea, ask = '', base = '/llm', ai = true) {
  const fixed = ask && screen(ask);
  if (fixed) return { source: 'fixed', text: fixed };
  const steps = { source: 'steps', text: question.steps.join('\n') };
  if (!ai) return { ...steps, why: 'AI is off' };
  try {
    const r = await fetch(base + '/v1/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(180000),
      body: JSON.stringify({ messages: [{ role: 'user', content: prompt(question, idea, ask) }],
        max_tokens: 180, temperature: 0.3, chat_template_kwargs: { enable_thinking: false } }),
    });
    if (!r.ok) return { ...steps, why: 'model not running' };
    const c = check((await r.json()).choices?.[0]?.message?.content, question);
    return c.ok ? { source: 'model', text: c.text } : { ...steps, why: c.why };
  } catch { return { ...steps, why: 'model not running' }; }
}
