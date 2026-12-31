// Questions, answers and worked steps. All of it is plain code, never the model,
// so a child is never marked wrong (or right) by a guess.

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
export const fraction = (n, d) => { const g = gcd(n, d); return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };

export const TOPICS = {
  add: {
    name: 'Adding and taking away',
    idea: 'Line up the ones, tens and hundreds. Work from the right. Carry or borrow when you need to.',
    make(r) {
      if (r() < 0.5) {
        const a = int(r, 120, 780), b = int(r, 115, 780);
        const ones = (a % 10) + (b % 10);
        return { q: `${a} + ${b}`, a: `${a + b}`, steps: [
          `Add the ones: ${a % 10} + ${b % 10} = ${ones}.`,
          `Split the second number: ${b} = ${b - (b % 100)} + ${b % 100}.`,
          `${a} + ${b - (b % 100)} = ${a + b - (b % 100)}.`,
          `${a + b - (b % 100)} + ${b % 100} = ${a + b}.`] };
      }
      const a = int(r, 400, 950), b = int(r, 115, a - 50), h = b - (b % 100);
      return { q: `${a} - ${b}`, a: `${a - b}`, steps: [
        `Split the number you take away: ${b} = ${h} + ${b % 100}.`,
        `${a} - ${h} = ${a - h}.`, `${a - h} - ${b % 100} = ${a - b}.`] };
    },
  },
  times: {
    name: 'Multiplying and sharing',
    idea: 'Multiplying is adding equal groups. Dividing is sharing into equal groups.',
    make(r) {
      if (r() < 0.5) {
        const a = int(r, 12, 49), b = int(r, 3, 9), t = a - (a % 10), o = a % 10;
        return { q: `${a} × ${b}`, a: `${a * b}`, steps: [
          `Split ${a} into ${t} + ${o}.`, `${t} × ${b} = ${t * b}.`, `${o} × ${b} = ${o * b}.`,
          `${t * b} + ${o * b} = ${a * b}.`] };
      }
      const b = int(r, 3, 9), c = int(r, 6, 24);
      return { q: `${b * c} ÷ ${b}`, a: `${c}`, steps: [
        `Ask: ${b} times what makes ${b * c}?`, `${b} × ${c} = ${b * c}.`, `So ${b * c} ÷ ${b} = ${c}.`] };
    },
  },
  fractions: {
    name: 'Fractions',
    idea: 'The bottom number says how many equal parts make a whole. The top number says how many parts you have.',
    make(r) {
      if (r() < 0.5) {
        const d = int(r, 3, 9), k = int(r, 3, 12), n = int(r, 1, d - 1);
        return { q: `${n}/${d} of ${d * k}`, a: `${n * k}`, steps: [
          `Share ${d * k} into ${d} equal parts: ${d * k} ÷ ${d} = ${k}.`,
          `Take ${n} of the parts: ${n} × ${k} = ${n * k}.`] };
      }
      const d = int(r, 5, 12), x = int(r, 1, d - 3), y = int(r, 1, d - x - 1);
      const s = fraction(x + y, d), raw = `${x + y}/${d}`;
      return { q: `${x}/${d} + ${y}/${d}`, a: s, steps: [
        `The bottom numbers are the same, so keep ${d}.`, `Add the top numbers: ${x} + ${y} = ${x + y}.`,
        s === raw ? `The answer is ${raw}.` : `${raw} is the same as ${s}.`] };
    },
  },
  percent: {
    name: 'Percentages',
    idea: 'Percent means "out of 100". 10% is one part when you share into 10 equal parts.',
    make(r) {
      const p = [10, 20, 25, 50, 75][int(r, 0, 4)], n = int(r, 2, 20) * 20, ans = (p * n) / 100;
      const steps = p % 25 === 0
        ? [`${p}% is ${fraction(p, 100)} of the number.`, ...(p === 75
            ? [`${n} ÷ 4 = ${n / 4}.`, `3 × ${n / 4} = ${ans}.`] : [`${n} ÷ ${100 / p} = ${ans}.`])]
        : [`10% of ${n} is ${n} ÷ 10 = ${n / 10}.`, ...(p === 20 ? [`20% is 2 × ${n / 10} = ${ans}.`] : [])];
      return { q: `${p}% of ${n}`, a: `${ans}`, steps };
    },
  },
};

// Accepts 1,250 / 1250 / 0.5 / 1/2 / 2/4 and spaces. Returns null when it is not a number.
export function parseAnswer(text) {
  const s = String(text ?? '').replace(/[,\s₦%]/g, '');
  let m = s.match(/^(-?\d+)\/(\d+)$/);
  if (m) return +m[2] ? +m[1] / +m[2] : null;
  return /^-?(\d+(\.\d+)?|\.\d+)$/.test(s) ? Number(s) : null;
}
export function mark(question, text) {
  const got = parseAnswer(text);
  return got === null ? null : Math.abs(got - parseAnswer(question.a)) < 1e-9;
}

export function makeQuestion(topic, r) { return { topic, ...TOPICS[topic].make(r) }; }

// The before quiz and after quiz test the same skill at the same number, with different sums.
// They are the same as the printed quizzes in docs/SCHOOL-TEST.md.
const QUIZ = {
  before: [['358 + 267', '625'], ['503 - 178', '325'], ['274 + 58', '332'], ['47 × 6', '282'], ['26 × 4', '104'], ['96 ÷ 4', '24'],
    ['3/4 of 20', '15'], ['1/5 + 2/5', '3/5'], ['3/8 + 1/8', '1/2'], ['20% of 60', '12'], ['10% of 250', '25'], ['25% of 80', '20']],
  after: [['467 + 285', '752'], ['604 - 257', '347'], ['386 + 47', '433'], ['38 × 7', '266'], ['36 × 3', '108'], ['84 ÷ 3', '28'],
    ['2/3 of 24', '16'], ['2/7 + 3/7', '5/7'], ['5/9 + 1/9', '2/3'], ['20% of 80', '16'], ['10% of 340', '34'], ['25% of 120', '30']],
};
export const quiz = which => QUIZ[which].map(([q, a]) => ({ q, a }));

// A plain sum typed as a question, such as "what is 12 x 7?". Returns "12 × 7 = 84", or null.
export function plainSum(text) {
  const m = String(text).toLowerCase().replace(/,(?=\d{3})/g, '')
    .match(/^(?:what is|what's|what does|how much is|calculate|work out|solve)?\s*(\d{1,6})\s*(\+|plus|-|−|minus|x|×|\*|times|÷|\/|divided by)\s*(\d{1,6})\s*(?:=|equal|equals)?\s*\??$/);
  if (!m) return null;
  const a = +m[1], b = +m[3], op = { plus: '+', minus: '-', '−': '-', x: '×', '*': '×', times: '×', '/': '÷', 'divided by': '÷' }[m[2]] || m[2];
  if (op === '÷' && b === 0) return 'You cannot divide by 0.';
  const left = a % b;
  if (op === '÷' && left) return `${a} ÷ ${b} = ${Math.floor(a / b)}, with ${left} left over`;
  return `${a} ${op} ${b} = ${{ '+': a + b, '-': a - b, '×': a * b, '÷': a / b }[op]}`;
}
