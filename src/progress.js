// Scores stay on this device. A learner is a code such as L07, never a name.
const KEY = 'nedra-mini-edu-v1';
export const validCode = c => /^[A-Z]{1,3}\d{1,3}$/.test(c);
export function load(store = localStorage) { try { return JSON.parse(store.getItem(KEY)) || {}; } catch { return {}; } }
export function save(data, store = localStorage) { store.setItem(KEY, JSON.stringify(data)); }
export function learner(data, code) {
  return (data[code] ||= { before: null, after: null, practice: { right: 0, tried: 0 }, explained: { model: 0, steps: 0 } });
}
export function toCsv(data) {
  const rows = Object.entries(data).map(([c, d]) => [c, d.before ?? '', d.after ?? '', d.practice.tried, d.practice.right, d.explained.model, d.explained.steps]);
  return ['learner,before_of_12,after_of_12,practice_tried,practice_right,ai_explanations,step_explanations', ...rows.map(r => r.join(','))].join('\n') + '\n';
}
export function summary(data) {
  const all = Object.values(data), both = all.filter(d => d.before !== null && d.after !== null);
  const avg = k => (both.length ? Math.round((both.reduce((s, d) => s + d[k], 0) / both.length) * 10) / 10 : null);
  return { learners: all.length, finishedBoth: both.length, before: avg('before'), after: avg('after'),
    improved: both.filter(d => d.after > d.before).length };
}
