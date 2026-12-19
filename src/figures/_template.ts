/** Copy to <id>.ts, then replace every placeholder. Files starting with "_" are not listed in the game. */
import type { Figure } from '../types';
import { doc, spec } from '../claims';

const step = (n: number, next: string) => ({
  type: 'decision' as const, short: `Moment ${n}`, date: 'Month Year', title: 'The question facing them',
  situation: [doc('What they knew at the time, with no hindsight.', 'one')],
  whys: ['a', 'b'],
  options: [
    { id: 'real', label: 'What they actually did', next, outcome: [doc('What followed.', 'one')] },
    { id: 'other', label: 'A plausible alternative', next: 'endOther', outcome: [spec('What might have followed.')] },
  ],
  actual: { option: 'real', why: 'a', account: [doc('What they did and said they were weighing.', 'one')] },
});

const figure: Figure = {
  id: 'template', order: 99, name: 'Full Name', role: 'Their role', period: 'Place, years',
  tagline: 'One line that sets the stakes.', art: 'generic', accent: '#444444',
  intro: [doc('Who and where you are.', 'one')],
  meters: [{ id: 'm1', label: 'A meter', start: 50 }],
  considerations: [{ id: 'a', label: 'One consideration' }, { id: 'b', label: 'Another' }],
  start: 'd1',
  nodes: {
    d1: step(1, 'd2'),
    d2: step(2, 'd3'),
    d3: step(3, 'endHistory'),
    endHistory: { type: 'ending', short: 'History', date: 'Year', title: 'What happened', historical: true, summary: [doc('The real ending.', 'one')] },
    endOther: { type: 'ending', short: 'Other', date: 'Year (imagined)', title: 'What might have happened', historical: false, summary: [spec('A plausible ending.')] },
  },
  afterwards: [doc('What really happened next.', 'one')],
  sources: { one: { title: 'Page title', publisher: 'Publisher', url: 'https://example.org/' } },
};
export default figure;
