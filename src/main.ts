import './style.css';
import type { Claim, DecisionNode, EndingNode, Figure } from './types';
import { figures } from './figures';
import { replay, summarise, type GameState, type Step } from './engine';
import { art } from './art';
import { branchMap } from './map';

const app = document.querySelector<HTMLElement>('#app')!;
const KEY = 'crossroads.v1';

interface Save { steps: Step[]; begun: boolean; seen: number; endings: string[] }

const load = (): Record<string, Save> => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {}; } catch { return {}; }
};
const saves = load();
const persist = () => {
  try { localStorage.setItem(KEY, JSON.stringify(saves)); } catch { /* storage blocked: play on without saving */ }
};
const saveFor = (id: string): Save => {
  const s = saves[id];
  if (!s || !Array.isArray(s.steps) || !Array.isArray(s.endings)) saves[id] = { steps: [], begun: false, seen: 0, endings: [] };
  return saves[id];
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const LABEL = { documented: 'Documented', debated: 'Historians debate', speculative: 'Speculative' };

function claimList(figure: Figure, claims: Claim[]): string {
  const ids = Object.keys(figure.sources);
  return `<ul class="claims">${claims.map((c) => `<li class="claim ${c.evidence}"><span class="badge">${LABEL[c.evidence]}</span> ${esc(c.text)}${(c.sources ?? [])
    .map((s) => ` <a class="cite" href="${esc(figure.sources[s].url)}" target="_blank" rel="noopener noreferrer" title="${esc(figure.sources[s].title)}" aria-label="Source ${ids.indexOf(s) + 1}: ${esc(figure.sources[s].title)}">[${ids.indexOf(s) + 1}]</a>`)
    .join('')}</li>`).join('')}</ul>`;
}

const sourceList = (figure: Figure) => `<details class="sources"><summary>Sources</summary><ol>${Object.values(figure.sources)
  .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>, ${esc(s.publisher)}</li>`).join('')}</ol></details>`;

function meters(figure: Figure, state: GameState): string {
  return `<div class="meters" role="group" aria-label="Story meters (a game device, not a historical measure)">${figure.meters
    .map((m) => `<label class="meter"><span>${esc(m.label)}</span><meter min="0" max="100" value="${state.meters[m.id]}">${state.meters[m.id]}</meter></label>`).join('')}</div>`;
}

function timeline(state: GameState, figure: Figure): string {
  const here = figure.nodes[state.current];
  const items = [...state.played.map((p) => p.decision), here];
  return `<ol class="timeline" aria-label="Your timeline">${items.map((n, i) => `<li${i === items.length - 1 ? ' aria-current="step"' : ''}><b>${esc(n.date)}</b><span>${esc(n.short)}</span></li>`).join('')}</ol>`;
}

const scene = (figure: Figure, date: string, title: string, body: string) =>
  `<article class="card" style="--accent:${figure.accent}">${art(figure.art, figure.accent)}
   <header><p class="date">${esc(figure.name)} &middot; ${esc(date)}</p><h1 tabindex="-1">${esc(title)}</h1></header>${body}</article>`;

function home(): string {
  return `<header class="masthead"><h1 tabindex="-1">Crossroads</h1><p>Stand where they stood. Choose. Then see what they did, and why.</p></header>
  <ul class="gallery">${figures.map((f) => {
    const s = saveFor(f.id);
    const state = replay(f, s.steps);
    const done = f.nodes[state.current].type === 'ending';
    const status = done && s.steps.length ? 'Finished: view your map' : s.begun ? 'Continue' : 'Begin';
    return `<li><a class="card tile" href="#/${f.id}" style="--accent:${f.accent}">${art(f.art, f.accent)}
      <span class="body"><span class="date">${esc(f.period)}</span><span class="name">${esc(f.name)}</span><span>${esc(f.role)}</span><span class="tag">${esc(f.tagline)}</span><span class="go">${status}</span></span></a></li>`;
  }).join('')}</ul>
  <aside class="note"><h2>How to read this</h2>
  <p>Each statement is labelled <span class="badge documented">Documented</span> <span class="badge debated">Historians debate</span> or <span class="badge speculative">Speculative</span>. Anything that did not happen is speculative. Scenes are written in the second person and are not the figure's own words unless quoted and sourced. The meters and the list of reasons are game devices and simplify real people.</p></aside>`;
}

function intro(f: Figure): string {
  return scene(f, f.period, f.tagline, `${claimList(f, f.intro)}<p><button class="primary" data-act="begin">Step into their place</button></p>${sourceList(f)}`);
}

function decision(f: Figure, state: GameState, node: DecisionNode): string {
  const banner = !node.actual ? '<p class="banner">What if: this scene never happened. Everything here is speculative.</p>'
    : state.diverged ? '<p class="banner">Back on the historical road. This scene describes what really happened; your earlier detour is hypothetical.</p>' : '';
  return scene(f, node.date, node.title, `${timeline(state, f)}${meters(f, state)}${banner}
    <h2>What you know</h2>${claimList(f, node.situation)}
    <form id="choice">
      <fieldset><legend>What do you do?</legend>${node.options.map((o) => `<label class="opt"><input type="radio" name="option" value="${o.id}" required> <span>${esc(o.label)}</span></label>`).join('')}</fieldset>
      <fieldset class="why"><legend>What weighs most with you?</legend>${node.whys.map((w) => `<label class="opt"><input type="radio" name="why" value="${w}" required> <span>${esc(f.considerations.find((c) => c.id === w)!.label)}</span></label>`).join('')}</fieldset>
      <button class="primary" type="submit">Decide</button>
    </form>`);
}

function reveal(f: Figure, state: GameState): string {
  const p = state.played[state.played.length - 1];
  const node = p.decision;
  const why = (id: string) => esc(f.considerations.find((c) => c.id === id)!.label);
  const actual = node.actual;
  const chosen = actual && node.options.find((o) => o.id === actual.option)!;
  const same = actual?.option === p.option;
  return scene(f, node.date, node.title, `${meters(f, state)}
    <section class="panel yourchoice"><h2>You chose</h2><p><b>${esc(p.chosen.label)}</b><br>because of: ${why(p.why)}</p></section>
    ${actual && chosen ? `<section class="panel history"><h2>${same ? 'So did ' : 'What '}${esc(f.name)}${same ? '' : ' did'}</h2><p><b>${esc(chosen.label)}</b><br>weighing: ${why(actual.why)}${p.why === actual.why ? ' (as you did)' : ''}</p>
      <p class="hint">The single "weighing" shown is a simplification of the account below.</p>${claimList(f, actual.account)}
      ${same ? '' : `<h3>What followed in history</h3>${claimList(f, chosen.outcome)}`}</section>` : ''}
    <section class="panel"><h2>${same ? 'What followed' : 'What might have followed'}</h2>${claimList(f, p.chosen.outcome)}</section>
    <p><button class="primary" data-act="continue">Continue</button></p>`);
}

function conclusion(f: Figure, state: GameState, node: EndingNode): string {
  const sum = summarise(f, state);
  const rows = state.played.map((p) => {
    const a = p.decision.actual;
    return `<tr><th scope="row">${esc(p.decision.short)}</th><td>${esc(p.chosen.label)}</td><td>${a ? esc(p.decision.options.find((o) => o.id === a.option)!.label) : '<i>never arose</i>'}</td></tr>`;
  }).join('');
  return scene(f, node.date, node.title, `
    <p class="banner">${node.historical ? (state.diverged ? 'You arrived at the historical ending by a partly different road.' : 'You walked the historical road.') : 'An ending that did not happen.'}</p>
    ${claimList(f, node.summary)}
    <h2>Your path and history</h2>${branchMap(f, state)}
    <table><thead><tr><th scope="col">Moment</th><th scope="col">You</th><th scope="col">${esc(f.name)}</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="score">You matched ${esc(f.name)} on <b>${sum.matched} of ${sum.total}</b> historical decision${sum.total === 1 ? '' : 's'} you faced.</p>
    <h2>What you weighed</h2>
    <table class="weights"><thead><tr><th scope="col">Consideration</th><th scope="col">You</th><th scope="col">Them, as we read it</th></tr></thead><tbody>${sum.considerations
      .map((c) => `<tr><th scope="row">${esc(c.label)}</th><td>${'&#9679;'.repeat(c.yours) || '&ndash;'}<span class="sr"> ${c.yours} times</span></td><td>${'&#9679;'.repeat(c.theirs) || '&ndash;'}<span class="sr"> ${c.theirs} times</span></td></tr>`).join('')}</tbody></table>
    <h2>What really happened next</h2>${claimList(f, f.afterwards)}
    ${sourceList(f)}
    <p><button class="primary" data-act="restart">Play again</button> <a class="button" href="#/">Choose another figure</a></p>`);
}

function render(focus = true) {
  const f = figures.find((x) => `#/${x.id}` === location.hash);
  let html: string;
  if (!f) html = home();
  else {
    const s = saveFor(f.id);
    const state = replay(f, s.steps);
    s.steps = state.played.map(({ node, option, why }) => ({ node, option, why }));
    s.seen = Math.min(s.seen, s.steps.length);
    const node = f.nodes[state.current];
    if (!s.begun) html = intro(f);
    else if (s.seen < s.steps.length) html = reveal(f, state);
    else if (node.type === 'decision') html = decision(f, state, node);
    else {
      if (!s.endings.includes(state.current)) s.endings.push(state.current);
      html = conclusion(f, state, node);
    }
    persist();
  }
  document.title = f ? `${f.name} - Crossroads` : 'Crossroads';
  app.innerHTML = `${f ? '<nav><a href="#/">&larr; All figures</a><button data-act="restart">Start over</button></nav>' : ''}${html}`;
  if (focus) {
    window.scrollTo(0, 0);
    app.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }
}

app.addEventListener('click', (e) => {
  const act = (e.target as HTMLElement).closest<HTMLElement>('[data-act]')?.dataset.act;
  const id = location.hash.slice(2);
  if (!act || !figures.some((f) => f.id === id)) return;
  const s = saveFor(id);
  if (act === 'begin') s.begun = true;
  if (act === 'continue') s.seen = s.steps.length;
  if (act === 'restart') Object.assign(s, { steps: [], begun: false, seen: 0 });
  persist();
  render();
});

app.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = figures.find((x) => `#/${x.id}` === location.hash)!;
  const s = saveFor(f.id);
  const data = new FormData(e.target as HTMLFormElement);
  s.steps.push({ node: replay(f, s.steps).current, option: String(data.get('option')), why: String(data.get('why')) });
  persist();
  render();
});

window.addEventListener('hashchange', () => render());
render(false);
