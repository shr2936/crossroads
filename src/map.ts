import type { Figure } from './types';
import { historyPath, type GameState } from './engine';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/**
 * Branch map: one row per step of depth, the historical route down the left-hand column,
 * other branches to its right. Rows keep it readable on narrow screens.
 */
export function branchMap(figure: Figure, state: GameState): string {
  const depth: Record<string, number> = {};
  const walk = (id: string, d: number) => {
    if (d <= (depth[id] ?? -1)) return;
    depth[id] = d;
    const node = figure.nodes[id];
    if (node.type === 'decision') node.options.forEach((o) => walk(o.next, d + 1));
  };
  walk(figure.start, 0);

  const history = historyPath(figure);
  const yours = [...state.played.map((p) => p.node), state.current];
  const rows: string[][] = [];
  for (const id of Object.keys(figure.nodes)) (rows[depth[id]] ??= []).push(id);
  const rank = (id: string) => (history.includes(id) ? 0 : yours.includes(id) ? 1 : 2);
  rows.forEach((r) => r.sort((a, b) => rank(a) - rank(b)));
  // Endings that sit on the historical row always leave column 0 to history.
  const offset = (r: string[]) => (r.some((id) => history.includes(id)) ? 0 : 1);

  const W = 132, H = 92, BW = 118, BH = 46;
  const cols = Math.max(...rows.map((r) => r.length + offset(r)));
  const pos: Record<string, { x: number; y: number }> = {};
  rows.forEach((r, y) => r.forEach((id, i) => (pos[id] = { x: (i + offset(r)) * W + 8, y: y * H + 8 })));

  const onPath = (path: string[], a: string, b: string) => path.some((id, i) => id === a && path[i + 1] === b);
  const edges: { cls: string; d: string }[] = [];
  for (const [id, node] of Object.entries(figure.nodes)) {
    if (node.type !== 'decision') continue;
    for (const next of new Set(node.options.map((o) => o.next))) {
      const a = pos[id], b = pos[next];
      const x1 = a.x + BW / 2, y1 = a.y + BH, x2 = b.x + BW / 2, y2 = b.y;
      const d = `M${x1} ${y1}C${x1} ${y1 + 30} ${x2} ${y2 - 30} ${x2} ${y2}`;
      const h = onPath(history, id, next), y = onPath(yours, id, next);
      edges.push({ cls: 'edge', d });
      if (h) edges.push({ cls: 'edge history', d });
      if (y) edges.push({ cls: 'edge yours', d });
    }
  }
  const order = ['edge', 'edge history', 'edge yours'];
  edges.sort((a, b) => order.indexOf(a.cls) - order.indexOf(b.cls));

  const nodes = Object.entries(figure.nodes).map(([id, node]) => {
    const { x, y } = pos[id];
    const cls = ['node', node.type, history.includes(id) ? 'history' : '', yours.includes(id) ? 'yours' : ''].join(' ');
    const tag = id === state.current ? 'your ending' : node.type === 'ending' ? (node.historical ? 'what happened' : 'ending') : node.actual ? 'decision' : 'what if';
    return `<g class="${cls}" data-node="${id}"><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="${node.type === 'ending' ? 22 : 6}"/>
      <text x="${x + BW / 2}" y="${y + 20}">${esc(node.short)}</text><text class="tag" x="${x + BW / 2}" y="${y + 36}">${tag}</text></g>`;
  });

  const width = cols * W + 4, height = rows.length * H - 30;
  return `<div class="map-scroll" tabindex="0" role="region" aria-label="Branch map, scrollable"><svg class="branch-map" viewBox="0 0 ${width} ${height}" style="min-width:${Math.min(width, 520)}px;max-width:${width * 1.15}px" role="img" aria-label="Your path compared with history. The same information is listed in the table below.">
    ${edges.map((e) => `<path class="${e.cls}" d="${e.d}"/>`).join('')}${nodes.join('')}</svg></div>
    <p class="legend"><span class="key history"></span> History <span class="key yours"></span> Your path</p>`;
}
