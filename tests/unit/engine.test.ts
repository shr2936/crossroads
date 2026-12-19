import { describe, expect, it } from 'vitest';
import { figures } from '../../src/figures';
import template from '../../src/figures/_template';
import { historyPath, replay, summarise, type Step } from '../../src/engine';
import { validate } from '../../src/validate';
import type { DecisionNode, Figure } from '../../src/types';

/** Every complete route through a figure. */
function routes(f: Figure, id = f.start, steps: Step[] = []): Step[][] {
  const node = f.nodes[id];
  if (node.type === 'ending') return [steps];
  return node.options.flatMap((o) => routes(f, o.next, [...steps, { node: id, option: o.id, why: node.whys[0] }]));
}

describe('engine', () => {
  it.each(figures.map((f) => [f.id, f] as const))('%s: every route ends, meters stay in range', (_id, f) => {
    for (const steps of routes(f)) {
      const state = replay(f, steps);
      expect(state.played).toHaveLength(steps.length);
      expect(f.nodes[state.current].type).toBe('ending');
      for (const v of Object.values(state.meters)) expect(v >= 0 && v <= 100).toBe(true);
    }
  });

  it.each(figures.map((f) => [f.id, f] as const))('%s: following history matches every decision', (_id, f) => {
    const path = historyPath(f);
    const steps = path.slice(0, -1).map((id) => {
      const n = f.nodes[id] as DecisionNode;
      return { node: id, option: n.actual!.option, why: n.actual!.why };
    });
    const state = replay(f, steps);
    const sum = summarise(f, state);
    expect(state.diverged).toBe(false);
    expect(sum.matched).toBe(sum.total);
    expect(sum.considerations.every((c) => c.yours === c.theirs)).toBe(true);
  });

  it('stops replaying a stale or tampered save', () => {
    const f = figures[0];
    const state = replay(f, [{ node: 'nope', option: 'x', why: 'y' }]);
    expect(state.played).toHaveLength(0);
    expect(state.current).toBe(f.start);
  });
});

describe('validator catches mistakes', () => {
  const broken = (change: (f: Figure) => void) => {
    const f = structuredClone(template);
    change(f);
    return validate(f).join('\n');
  };
  const first = (f: Figure) => f.nodes[f.start] as DecisionNode;

  it('dead end', () => expect(broken((f) => { first(f).options = []; })).toContain('2-4 options'));
  it('missing node', () => expect(broken((f) => { first(f).options[1].next = 'ghost'; })).toContain('does not exist'));
  it('unreachable node', () => expect(broken((f) => { f.nodes.orphan = structuredClone(f.nodes.endOther); })).toContain('unreachable'));
  it('cycle', () => expect(broken((f) => { first(f).options[1].next = f.start; })).toContain('cycle'));
  it('unsourced fact', () => expect(broken((f) => { first(f).situation[0].sources = []; })).toContain('without a source'));
  it('missing label', () => expect(broken((f) => { delete (first(f).situation[0] as { evidence?: string }).evidence; })).toContain('evidence label'));
  it('unlabelled counterfactual', () => expect(broken((f) => { first(f).options[1].outcome[0] = { text: 'x', evidence: 'documented', sources: ['one'] }; })).toContain('speculative'));
});
