import { TOPICS, makeQuestion, mark, quiz, rng } from './maths.js';
import { explain, modelReady } from './tutor.js';
import { answer } from './ask.js';
import { ENGLISH, shuffle } from './english.js';
import { LIBRARY } from './library.js';
import * as store from './progress.js';

const $ = id => document.getElementById(id);
const data = store.load();
let me = null, code = '';

function el(tag, text, attrs = {}) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  for (const [k, v] of Object.entries(attrs)) k.startsWith('on') ? (e[k] = v) : e.setAttribute(k, v);
  return e;
}
const show = (...nodes) => { $('main').replaceChildren(...nodes); $('main').querySelector('input,h1')?.focus?.(); };
const button = (text, onclick, cls = '') => el('button', text, { onclick, class: cls, type: 'button' });

const MISTAKES = 'Nedra is AI and can make mistakes. Check important answers with a teacher, a grown-up or a book.';

function start() {
  show(el('h1', 'What would you like to learn?'), el('p', 'Free, and it works with no internet.'),
    choice('Ask Nedra', 'Science, our world and English', askPage), choice('Maths', 'Practise sums and see how they work', mathsStart),
    choice('English practice', 'Words, sentences and meanings', englishStart),
    el('p', 'For grown-ups: please stay nearby when a child uses an AI. This is good practice with every AI, because all of them can make mistakes.', { class: 'note' }),
    button('Teacher: see maths results', teacher, 'plain'));
}
function choice(name, about, go) { const b = el('button', '', { type: 'button', class: 'choice', onclick: go }); b.append(el('strong', name), el('span', about)); return b; }

let adult = false;
let aiOn = false; // Off every time the page opens, until a grown-up turns it on.
function aiSwitch() {
  const box = el('div', '', { class: 'ai-switch' });
  const draw = asking => box.replaceChildren(...(aiOn
    ? [el('p', 'AI answers are on. Please stay nearby and check them together.'), button('Turn AI answers off', () => { aiOn = false; draw(); }, 'small')]
    : asking
      ? [el('p', 'For grown-ups only. When there is no written answer, a small AI on this computer will try. It can be wrong. Stay nearby and check its answers together.'), button('I am a grown-up. Turn it on', () => { aiOn = true; draw(); }, 'small'), button('Keep it off', () => draw(), 'small')]
      : [el('p', 'AI answers are off. Only written answers are shown.'), button('Grown-ups: turn on AI answers', () => draw(true), 'small')]));
  draw(); return box;
}
const LABEL = {
  checked: 'Checked by a teacher', written: 'Written answer, not from the AI. A teacher has not checked it yet', code: 'Worked out by code',
  ai: 'AI answer, not checked', none: 'No checked answer', fixed: 'Please read this',
};
function askPage() {
  const input = el('input', '', { id: 'ask', maxlength: 300, autocomplete: 'off' });
  const out = el('div', '', { class: 'out', 'aria-live': 'polite' });
  const send = async q => {
    input.value = '';
    out.replaceChildren(el('p', q, { class: 'asked' }), el('p', 'Thinking. On an older computer this can take a minute or two.'));
    const x = await answer(q, { adult, ai: aiOn });
    out.replaceChildren(el('p', q, { class: 'asked' }), el('h2', LABEL[x.source], { class: x.source }), ...x.text.split('\n').filter(l => l.trim()).map(l => el('p', l.replace(/\*\*/g, ''))));
    if (x.source === 'ai') out.append(el('p', MISTAKES, { class: 'note' }));
    if (x.near?.length) out.append(el('p', 'You can also ask:'), ...x.near.map(n => button(n, () => send(n), 'small')));
  };
  const f = el('form', '', { onsubmit: e => { e.preventDefault(); if (input.value.trim()) send(input.value.trim()); } });
  f.append(el('label', 'Your question', { for: 'ask' }), input, el('button', 'Ask', { type: 'submit' }));
  const who = el('div', '', { class: 'who', role: 'group', 'aria-label': 'Who is asking?' });
  const pick = () => who.replaceChildren(...[['Explain for a child', false], ['Explain for an adult', true]].map(([t, v]) => el('button', t, { type: 'button', class: 'small', 'aria-pressed': String(adult === v), onclick: () => { adult = v; pick(); } })));
  pick();
  const ideas = el('div'); for (const e of shuffle(LIBRARY).slice(0, 4)) ideas.append(button(e[1], () => send(e[1]), 'small'));
  show(el('h1', 'Ask Nedra'), el('p', "Don't type your name, address, school or phone number."), who, f, out, el('p', 'Try one of these:'), ideas, aiSwitch(), button('Back', start, 'plain'));
}

function englishStart() {
  const grid = el('div', '', { class: 'topics' });
  for (const k of Object.keys(ENGLISH)) grid.append(button(k, () => english(k)));
  show(el('h1', 'English practice'), el('p', 'Pick one. Six questions each.'), grid, button('Back', start, 'plain'));
}
function english(topic) {
  const items = shuffle(ENGLISH[topic]); let i = 0, right = 0;
  const next = () => {
    if (i === items.length) return show(el('h1', 'Finished'), el('p', `You got ${right} of ${items.length} right first time.`), button('Do it again', () => english(topic)), button('Back', englishStart, 'plain'));
    const [q, choices, why] = items[i]; let first = true;
    const out = el('div', '', { class: 'out', 'aria-live': 'polite' }), box = el('div', '', { class: 'options' });
    for (const c of shuffle(choices)) box.append(button(c, e => {
      const ok = c === choices[0];
      if (ok) { if (first) right++; i++; for (const b of box.children) b.disabled = true; out.replaceChildren(el('h2', 'Correct'), el('p', why), button('Next', next)); }
      else { first = false; e.currentTarget.disabled = true; out.replaceChildren(el('h2', 'Not yet'), el('p', 'Have another try.')); }
    }, 'option'));
    show(el('p', `${topic}. Question ${i + 1} of ${items.length}`), el('h1', q, { class: 'q' }), box, out, button('Stop', englishStart, 'plain'));
  };
  next();
}

function mathsStart() {
  const input = el('input', '', { id: 'code', placeholder: 'L07', autocomplete: 'off', maxlength: 6 });
  const err = el('p', '', { class: 'err', role: 'alert' });
  const form = el('form', '', { onsubmit: e => {
    e.preventDefault();
    code = input.value.trim().toUpperCase();
    if (!store.validCode(code)) { err.textContent = 'Use the code your teacher gave you, like L07. Do not type your name.'; return; }
    me = store.learner(data, code); store.save(data); home();
  } });
  form.append(el('label', 'Your learner code', { for: 'code' }), input, el('button', 'Start', { type: 'submit' }), err);
  show(el('h1', 'Maths'), el('p', 'For ages 9 to 13. Try a sum, and get a simple explanation when you are stuck. Code marks every answer.'), form,
    button('Back', start, 'plain'));
}

function home() {
  const n = [el('h1', `Hello, ${code}`)];
  if (me.before === null) {
    n.push(el('p', 'First, a short quiz so we know where to start. 12 questions. It is fine to get some wrong.'),
      button('Start first quiz', () => runQuiz('before')));
  } else {
    n.push(el('p', 'Pick something to practise.'));
    const grid = el('div', '', { class: 'topics' });
    for (const [k, t] of Object.entries(TOPICS)) grid.append(button(t.name, () => practise(k)));
    n.push(grid);
    n.push(me.after === null ? button('Take the last quiz', () => runQuiz('after'), 'plain')
      : el('p', `First quiz: ${me.before} of 12. Last quiz: ${me.after} of 12.`, { class: 'score' }));
  }
  n.push(button('Change learner', mathsStart, 'plain'), button('Back to all subjects', start, 'plain')); show(...n);
}

function answerForm(onAnswer, label) {
  const input = el('input', '', { id: 'ans', inputmode: 'text', autocomplete: 'off', maxlength: 12 });
  const err = el('p', '', { class: 'err', role: 'alert' });
  const f = el('form', '', { onsubmit: e => {
    e.preventDefault(); if (input.value.trim() === '') { err.textContent = 'Type a number first.'; return; }
    err.textContent = ''; if (onAnswer(input.value) === null) err.textContent = 'Type only a number, like 24 or 3/4.';
  } });
  f.append(el('label', 'Your answer', { for: 'ans' }), input, el('button', label, { type: 'submit' }), err);
  return f;
}

function runQuiz(which) {
  const qs = quiz(which); let i = 0, right = 0;
  const next = () => {
    if (i === qs.length) {
      me[which] = right; store.save(data);
      return show(el('h1', 'Quiz finished'), el('p', `You got ${right} of ${qs.length}. Well done for finishing.`), button('Go on', home));
    }
    const q = qs[i];
    show(el('p', `Question ${i + 1} of ${qs.length}`), el('h1', q.q, { class: 'sum' }), answerForm(v => {
      const ok = mark(q, v); if (ok === null) return null;
      if (ok) right++; i++; next(); return ok;
    }, 'Next'), button('I do not know', () => { i++; next(); }, 'plain'));
  };
  next();
}

const r = rng(Date.now());
function practise(topic) {
  const t = TOPICS[topic], q = makeQuestion(topic, r); let done = false;
  const out = el('div', '', { class: 'out', 'aria-live': 'polite' });
  const help = async ask => {
    out.replaceChildren(el('p', 'Thinking...'));
    const x = await explain(q, t.idea, ask, undefined, aiOn);
    if (x.source in me.explained) { me.explained[x.source]++; store.save(data); }
    const label = { model: 'Explained by the AI on this computer', steps: 'Worked steps', fixed: 'Please read this' }[x.source];
    out.replaceChildren(el('h2', label), ...x.text.split('\n').filter(Boolean).map(l => el('p', l)));
  };
  const ask = el('input', '', { id: 'ask', maxlength: 200, autocomplete: 'off', placeholder: 'Why do we share by 4?' });
  const askForm = el('form', '', { onsubmit: e => { e.preventDefault(); if (ask.value.trim()) { help(ask.value.trim()); ask.value = ''; } } });
  askForm.append(el('label', 'Ask about this sum', { for: 'ask' }), ask, el('button', 'Ask', { type: 'submit' }));
  show(el('p', t.name), el('h1', q.q, { class: 'sum' }), answerForm(v => {
    const ok = mark(q, v); if (ok === null) return null;
    if (!done) { done = true; me.practice.tried++; if (ok) me.practice.right++; store.save(data); }
    out.replaceChildren(el('h2', ok ? 'Correct' : 'Not yet'), el('p', ok ? `Yes, the answer is ${q.a}.` : 'Have another look, or press "Explain it".'));
    return ok;
  }, 'Check'), out, button('Explain it', () => help('')), button('Next sum', () => practise(topic)), askForm, button('Back', home, 'plain'));
}

function teacher() {
  const s = store.summary(data);
  const table = el('table'); const head = el('tr');
  for (const h of ['Learner', 'First quiz', 'Last quiz', 'Practised']) head.append(el('th', h)); table.append(head);
  for (const [c, d] of Object.entries(data)) { const tr = el('tr'); for (const v of [c, d.before ?? '-', d.after ?? '-', d.practice.tried]) tr.append(el('td', String(v))); table.append(tr); }
  show(el('h1', 'Results on this computer'),
    el('p', s.finishedBoth ? `${s.finishedBoth} learners took both quizzes. Average went from ${s.before} to ${s.after} of 12. ${s.improved} improved.` : 'No learner has taken both quizzes yet.'),
    table, button('Download results (CSV)', () => {
      const a = el('a', '', { href: URL.createObjectURL(new Blob([store.toCsv(data)], { type: 'text/csv' })), download: 'nedra-mini-edu-results.csv' }); a.click();
    }), button('Back', start, 'plain'));
}

async function status() {
  $('status').textContent = `${navigator.onLine ? 'Online' : 'Offline'}. ${await modelReady() ? 'AI on this computer is ready' : 'AI is not running, everything else still works'}`;
}
status(); setInterval(status, 15000);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
start();
