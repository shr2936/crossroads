import type { DecisionNode, Figure, Option } from './types';

export interface Step { node: string; option: string; why: string }

export interface Played extends Step { decision: DecisionNode; chosen: Option }

export interface GameState {
  played: Played[];
  /** Node the player is now at. */
  current: string;
  meters: Record<string, number>;
  /** True once any choice has differed from history. */
  diverged: boolean;
}

const clamp = (n: number) => Math.max(0, Math.min(100, n));

/** State is always rebuilt from the saved steps, so stale or edited saves stop at the last valid step. */
export function replay(figure: Figure, steps: Step[]): GameState {
  const state: GameState = {
    played: [],
    current: figure.start,
    meters: Object.fromEntries(figure.meters.map((m) => [m.id, m.start])),
    diverged: false,
  };
  for (const step of steps) {
    const node = figure.nodes[state.current];
    if (!node || node.type !== 'decision' || step.node !== state.current) break;
    const chosen = node.options.find((o) => o.id === step.option);
    if (!chosen || !node.whys.includes(step.why)) break;
    state.played.push({ ...step, decision: node, chosen });
    for (const [id, delta] of Object.entries(chosen.effects ?? {})) state.meters[id] = clamp(state.meters[id] + delta);
    if (!node.actual || node.actual.option !== chosen.id) state.diverged = true;
    state.current = chosen.next;
  }
  return state;
}

/** Node ids along the real historical route, from the start to the historical ending. */
export function historyPath(figure: Figure): string[] {
  const path: string[] = [];
  let id: string | undefined = figure.start;
  while (id && !path.includes(id)) {
    path.push(id);
    const node: Figure['nodes'][string] = figure.nodes[id];
    if (!node || node.type !== 'decision') break;
    id = node.options.find((o) => o.id === node.actual?.option)?.next;
  }
  return path;
}

export function summarise(figure: Figure, state: GameState) {
  const comparable = state.played.filter((p) => p.decision.actual);
  const matched = comparable.filter((p) => p.decision.actual!.option === p.option).length;
  const considerations = figure.considerations
    .map((c) => ({
      ...c,
      yours: state.played.filter((p) => p.why === c.id).length,
      theirs: comparable.filter((p) => p.decision.actual!.why === c.id).length,
    }))
    .filter((c) => c.yours || c.theirs);
  return { matched, total: comparable.length, considerations };
}
