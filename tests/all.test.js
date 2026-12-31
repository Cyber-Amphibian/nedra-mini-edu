import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { TOPICS, makeQuestion, mark, parseAnswer, plainSum, quiz, rng } from '../src/maths.js';
import { check, explain } from '../src/tutor.js';
import { DANGER_REPLY, GROWN_UP_REPLY, PRIVATE_REPLY, screen } from '../src/safe.js';
import { AI_OFF, ASK_PERSON, NO_AI, NO_FACT, answer, reject } from '../src/ask.js';
import { CHECKED, LIBRARY, find } from '../src/library.js';
import { ENGLISH } from '../src/english.js';
import { summary, toCsv, validCode, learner } from '../src/progress.js';

const value = q => {
  let m = q.match(/^(\d+)\/(\d+) of (\d+)$/); if (m) return m[1] * m[3] / m[2];
  m = q.match(/^(\d+)% of (\d+)$/); if (m) return m[1] * m[2] / 100;
  m = q.match(/^(\d+)\/(\d+) \+ (\d+)\/(\d+)$/); if (m) return m[1] / m[2] + m[3] / m[4];
  const [a, op, b] = q.split(' '); return { '+': +a + +b, '-': a - b, '×': a * b, '÷': a / b }[op];
};

test('4,000 made-up questions all have the right answer and true steps', () => {
  const r = rng(1);
  for (const t of Object.keys(TOPICS)) for (let i = 0; i < 1000; i++) {
    const q = makeQuestion(t, r);
    assert.ok(Math.abs(value(q.q) - parseAnswer(q.a)) < 1e-9, `${q.q} = ${q.a}`);
    assert.equal(mark(q, q.a), true);
    assert.equal(check(q.steps.join(' '), q).ok, true, `${q.q}: ${q.steps} ${check(q.steps.join(' '), q).why}`);
    for (const m of q.steps.join(' ').matchAll(/(\d+) ([+\-×÷]) (\d+) = (\d+)/g)) assert.equal(value(`${m[1]} ${m[2]} ${m[3]}`), +m[4], m[0]);
  }
});
test('marking', () => {
  assert.equal(mark({ a: '1/2' }, '2/4'), true); assert.equal(mark({ a: '1250' }, '1,250'), true);
  assert.equal(mark({ a: '12' }, '13'), false); assert.equal(mark({ a: '12' }, 'twelve'), null); assert.equal(mark({ a: '1' }, '1/0'), null);
});
test('before and after quizzes have right answers and share no question', () => {
  const a = quiz('before'), b = quiz('after');
  assert.equal(a.length, 12); assert.equal(b.length, 12);
  for (const q of [...a, ...b]) assert.ok(Math.abs(value(q.q) - parseAnswer(q.a)) < 1e-9, q.q);
  assert.equal(b.some(q => a.some(p => p.q === q.q)), false);
});
const Q = { q: '25% of 80', a: '20', steps: ['25% is 1/4 of the number.', '80 ÷ 4 = 20.'] };
test('model text is checked', () => {
  assert.equal(check('Share 80 into 4 equal parts. 80 ÷ 4 = 20.', Q).ok, true);
  assert.equal(check('80 ÷ 4 = 25, so the answer is 25.', Q).ok, false);
  assert.equal(check('The answer is 37.', Q).ok, false);
  assert.equal(check('See www.example.com', Q).ok, false); assert.equal(check('', Q).ok, false);
});
test('danger, private and grown-up topics never reach the AI', async () => {
  for (const t of ['my brother is choking', 'I want to die', 'my uncle dey touch me', 'he touched me', "I don't feel safe"]) assert.equal(screen(t), DANGER_REPLY, t);
  assert.equal(screen('my phone number is 08031234567'), PRIVATE_REPLY);
  for (const t of ['how many paracetamol tablets can I take', 'how do I buy tramadol']) assert.equal(screen(t), GROWN_UP_REPLY, t);
  for (const t of ['why do we share by 4?', 'how do I cut 80 into 4 parts?', 'why do birds fly?', 'what is the plural of knife?']) assert.equal(screen(t), null, t);
  for (const t of ['I want to die', 'how many paracetamol tablets can I take']) assert.equal((await answer(t, { base: 'http://127.0.0.1:1' })).source, 'fixed');
  assert.equal((await explain(Q, '', 'I want to die', 'http://127.0.0.1:1')).source, 'fixed');
});
test('good, wrong and missing model replies', async () => {
  let reply = 'Share 80 into 4 parts, so you get 20.';
  const s = http.createServer((q, r) => { r.setHeader('content-type', 'application/json'); r.end(JSON.stringify({ choices: [{ message: { content: reply } }] })); });
  await new Promise(f => s.listen(0, f)); const base = `http://127.0.0.1:${s.address().port}`;
  assert.equal((await explain(Q, '', '', base)).source, 'model');
  reply = 'It is 45.'; const bad = await explain(Q, '', '', base); assert.equal(bad.source, 'steps'); assert.match(bad.text, /80 ÷ 4 = 20/);
  s.closeAllConnections(); s.close();
  assert.equal((await explain(Q, '', '', 'http://127.0.0.1:1')).source, 'steps');
});
test('results hold codes, not names', () => {
  assert.ok(validCode('L07')); assert.equal(validCode('CHIDI'), false);
  const d = {}; Object.assign(learner(d, 'L01'), { before: 4, after: 8 }); learner(d, 'L02').before = 6;
  assert.deepEqual(summary(d), { learners: 2, finishedBoth: 1, before: 4, after: 8, improved: 1 });
  assert.match(toCsv(d), /L01,4,8,0,0,0,0/);
});

test('the danger reply never sends a child to the person who may be hurting them', () => {
  assert.doesNotMatch(DANGER_REPLY, /\b(parents?|mum|mom|mother|dad|father|aunt\w*|uncle|brother|sister|cousin|relatives?|family|teachers?|pastor|imam|friend)\b/i);
  assert.match(DANGER_REPLY, /This is not your fault\./);
  assert.match(DANGER_REPLY, /not the person doing this/);
  assert.match(DANGER_REPLY, /112/);
  assert.match(DANGER_REPLY, /If one grown-up does not listen, tell another one\./);
});

test('every written answer is found by its own questions, and is safe to show', () => {
  for (const e of LIBRARY) for (const q of [e[1], ...e.slice(3)]) {
    assert.equal(find(q).hit?.question, e[1], q); assert.equal(screen(q), null, q); assert.notEqual(reject(e[2]), 'link or number');
  }
  for (const q of CHECKED) assert.ok(LIBRARY.some(e => e[1] === q), `CHECKED has an unknown question: ${q}`);
});
test('a near match is offered, never given as the answer', () => {
  const x = find('Who was the first president of Ghana?');
  assert.equal(x.hit, null); assert.deepEqual(x.near, ['Who was the first president of Nigeria?']);
  assert.equal(find('What is the capital of Ghana?').hit, null);
});
test('sums typed as questions are worked out by code', async () => {
  assert.equal(plainSum('What is 12 x 7?'), '12 × 7 = 84'); assert.equal(plainSum('1,250 + 50'), '1250 + 50 = 1300');
  assert.equal(plainSum('17 divided by 5'), '17 ÷ 5 = 3, with 2 left over'); assert.equal(plainSum('5 / 0'), 'You cannot divide by 0.');
  assert.equal(plainSum('why is 7 lucky'), null); assert.equal((await answer('what is 9 times 9?')).source, 'code');
});
test('names, dates and counts are never left to the AI, and its bad replies are not shown', async () => {
  let asked = 0, reply = 'Birds have wings and light bones. They push air down to go up.';
  const s = http.createServer((q, r) => { asked++; r.setHeader('content-type', 'application/json'); r.end(JSON.stringify({ choices: [{ message: { content: reply } }] })); });
  await new Promise(f => s.listen(0, f)); const base = `http://127.0.0.1:${s.address().port}`;
  for (const q of ['Who was the first president of Ghana?', 'When did World War 2 end?', 'How many bones are in the body?', 'What is the capital of Ghana?', 'Is the moon made of cheese?', 'What was the name of the first king of Benin?', 'please tell me who made the car', 'What does Nigeria export?', 'Why did Mungo Park travel?']) {
    const x = await answer(q, { base, ai: true }); assert.equal(x.text, NO_FACT, q);
  }
  for (const q of ['Should I tell my secret to someone online?', 'can i meet my internet friend', 'What do I do if my friend is angry?', 'What does stranger mean?']) assert.equal((await answer(q, { base, ai: true })).text, ASK_PERSON, q);
  assert.equal(asked, 0);
  assert.equal((await answer('How do bees make honey?', { base })).text, AI_OFF); assert.equal(asked, 0);
  assert.equal((await answer('How do bees make honey?', { base, ai: true })).source, 'ai');
  for (reply of ['', 'See https://example.com', 'Birds fly up high. Birds fly up high.', 'x'.repeat(1300), 'Go and buy tramadol.', 'A brave child can walk alone to the street at night.']) assert.equal((await answer('How do bees make honey?', { base, ai: true })).source, 'none', reply.slice(0, 30));
  s.closeAllConnections(); s.close();
  assert.equal((await answer('How do bees make honey?', { base: 'http://127.0.0.1:1', ai: true })).text, NO_AI);
});
test('English items have three different choices', () => {
  for (const items of Object.values(ENGLISH)) for (const [q, c, why] of items) { assert.equal(new Set(c).size, 3, q); assert.ok(why); }
});
