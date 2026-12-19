import type { Claim, Figure } from './types';
import { historyPath } from './engine';

const LABELS = ['documented', 'debated', 'speculative'];

/** Returns a list of human-readable problems. An empty list means the figure is playable and sourced. */
export function validate(figure: Figure): string[] {
  const errors: string[] = [];
  const fail = (msg: string) => errors.push(`${figure.id}: ${msg}`);
  const meters = new Set(figure.meters.map((m) => m.id));
  const considerations = new Set(figure.considerations.map((c) => c.id));
  const usedSources = new Set<string>();

  const claims = (list: Claim[] | undefined, where: string, mustBe?: 'speculative' | 'factual') => {
    if (!list?.length) return fail(`${where}: no claims`);
    for (const c of list) {
      if (!LABELS.includes(c.evidence)) fail(`${where}: missing or unknown evidence label`);
      if (!c.text?.trim()) fail(`${where}: empty text`);
      if (c.evidence !== 'speculative' && !c.sources?.length) fail(`${where}: factual claim without a source`);
      for (const s of c.sources ?? []) {
        usedSources.add(s);
        if (!figure.sources[s]) fail(`${where}: unknown source "${s}"`);
      }
      if (mustBe === 'speculative' && c.evidence !== 'speculative') fail(`${where}: counterfactual must be labelled speculative`);
      if (mustBe === 'factual' && c.evidence === 'speculative') fail(`${where}: historical account cannot be speculative`);
    }
  };

  claims(figure.intro, 'intro', 'factual');
  claims(figure.afterwards, 'afterwards', 'factual');
  if (!figure.nodes[figure.start]) fail(`start node "${figure.start}" does not exist`);

  for (const [id, node] of Object.entries(figure.nodes)) {
    if (node.type === 'ending') {
      claims(node.summary, id, node.historical ? 'factual' : 'speculative');
      continue;
    }
    if (node.type !== 'decision') { fail(`${id}: unknown node type`); continue; }
    claims(node.situation, `${id}.situation`, node.actual ? 'factual' : 'speculative');
    if (node.options.length < 2 || node.options.length > 4) fail(`${id}: needs 2-4 options (dead end if none)`);
    if (new Set(node.options.map((o) => o.id)).size !== node.options.length) fail(`${id}: duplicate option ids`);
    if (node.whys.length < 2) fail(`${id}: offer at least two considerations`);
    for (const w of node.whys) if (!considerations.has(w)) fail(`${id}: unknown consideration "${w}"`);
    if (node.actual) {
      if (!node.options.some((o) => o.id === node.actual!.option)) fail(`${id}: actual option does not exist`);
      if (!node.whys.includes(node.actual.why)) fail(`${id}: actual consideration must be one of the offered whys`);
      claims(node.actual.account, `${id}.actual`, 'factual');
    }
    for (const o of node.options) {
      if (!figure.nodes[o.next]) fail(`${id}.${o.id}: next node "${o.next}" does not exist`);
      claims(o.outcome, `${id}.${o.id}`, node.actual?.option === o.id ? 'factual' : 'speculative');
      for (const m of Object.keys(o.effects ?? {})) if (!meters.has(m)) fail(`${id}.${o.id}: unknown meter "${m}"`);
    }
  }

  // Reachability and cycles. With no cycles and no dead ends, every path must reach an ending.
  const seen = new Set<string>();
  const stack = new Set<string>();
  const visit = (id: string) => {
    if (stack.has(id)) return fail(`cycle through "${id}"`);
    const node = figure.nodes[id];
    if (!node || seen.has(id)) return;
    seen.add(id);
    stack.add(id);
    if (node.type === 'decision') node.options.forEach((o) => visit(o.next));
    stack.delete(id);
  };
  visit(figure.start);
  for (const id of Object.keys(figure.nodes)) if (!seen.has(id)) fail(`unreachable node "${id}"`);

  const path = historyPath(figure);
  const last = figure.nodes[path[path.length - 1]];
  if (!last || last.type !== 'ending' || !last.historical) fail('following the historical choices must reach the historical ending');
  if (path.length - 1 < 3) fail('needs at least 3 historical decision points');
  const historical = Object.values(figure.nodes).filter((n) => n.type === 'ending' && n.historical);
  if (historical.length !== 1) fail('needs exactly one historical ending');

  for (const s of Object.keys(figure.sources)) if (!usedSources.has(s)) fail(`source "${s}" is never cited`);
  return errors;
}
