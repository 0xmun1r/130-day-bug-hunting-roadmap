// Builds the sidebar from the Markdown files, so nothing needs updating by hand.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const topics = require('./src/data/topics.json');
const heading = (rel) => {
  const line = fs.readFileSync(path.join(root, rel), 'utf8').split('\n').find((l) => l.startsWith('# '));
  return line ? line.slice(2).trim() : rel;
};
const pad = (n, w) => String(n).padStart(w, '0');
const clean = (s) => s.replace(/^[\p{Extended_Pictographic}\uFE0F\u200d\s]+/u, '');
const weeks = [];
for (let w = 1; w <= 26; w++) {
  const items = [];
  for (let d = (w - 1) * 5 + 1; d <= w * 5; d++) {
    items.push({ type: 'doc', id: `days/day-${pad(d, 3)}`, label: heading(`days/day-${pad(d, 3)}.md`).replace(/^Day (\d+) - /, '$1 · ') });
  }
  weeks.push({ type: 'category', label: clean(heading(`weeks/week-${pad(w, 2)}.md`)), link: { type: 'doc', id: `weeks/week-${pad(w, 2)}` }, collapsed: true, items });
}
module.exports = {
  learn: [
    'ROADMAP',
    { type: 'category', label: 'The 130-day plan', collapsed: false, items: weeks },
    {
      type: 'category', label: 'Topics & resources', collapsed: true,
      link: { type: 'doc', id: 'resources/README' },
      items: topics.map((t) => ({ type: 'doc', id: `resources/${t.slug}/README`, label: t.name })),
    },
    'RESOURCES',
    { type: 'category', label: 'Community', collapsed: true, items: ['CONTRIBUTING', 'ETHICS', 'CODE_OF_CONDUCT'] },
  ],
};
