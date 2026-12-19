import type { ArtKey } from './types';

/** Original flat illustrations drawn in SVG, in the manner of period posters. No third-party images. */
const INK = '#221c17';
const PAPER = '#f1e6cf';

const rays = (cx: number, cy: number) =>
  Array.from({ length: 13 }, (_, i) => {
    const a = Math.PI + (i * Math.PI) / 12;
    return `<line x1="${cx + 34 * Math.cos(a)}" y1="${cy + 34 * Math.sin(a)}" x2="${cx + 260 * Math.cos(a)}" y2="${cy + 260 * Math.sin(a)}"/>`;
  }).join('');

const walker = (x: number, y: number, s: number, staff = false) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${INK}"><circle cx="0" cy="-34" r="6"/><path d="M-7-27h14l5 20-6 1 4 22h-5l-5-18-6 18h-5l5-23-6-1z"/>${staff ? `<path d="M10-30 17 17" stroke="${INK}" stroke-width="2"/>` : ''}</g>`;

const SCENES: Record<ArtKey, (a: string) => string> = {
  salt: (a) =>
    `<g stroke="${a}" stroke-width="5" opacity=".35">${rays(300, 118)}</g><circle cx="300" cy="118" r="30" fill="${a}"/>
    <path d="M0 122h400v58H0z" fill="${a}" opacity=".55"/><path d="M0 140q50-8 100 0t100 0 100 0 100 0M0 154q50-8 100 0t100 0 100 0 100 0" stroke="${PAPER}" stroke-width="2" fill="none"/>
    <path d="M0 180v-30q120-18 250 30z" fill="${PAPER}" stroke="${INK}"/>
    ${walker(150, 150, 1.25, true)}${walker(112, 145, 1)}${walker(82, 141, 0.85)}${walker(58, 138, 0.7)}${walker(39, 136, 0.55)}`,
  cell: (a) =>
    `<rect width="400" height="180" fill="${a}" opacity=".25"/><rect x="130" y="22" width="140" height="120" fill="${PAPER}"/>
    <circle cx="232" cy="58" r="20" fill="#d9942f"/><path d="M130 120q40-44 70-10t70-20v52H130z" fill="${a}"/>
    <g stroke="${INK}" stroke-width="8"><path d="M152 18v128M186 18v128M220 18v128M254 18v128M124 82h152"/></g>
    <rect x="124" y="16" width="152" height="132" fill="none" stroke="${INK}" stroke-width="10"/>
    <path d="M0 180v-22h400v22z" fill="${INK}"/><path d="M130 148 60 180h200l10-32z" fill="${PAPER}" opacity=".25"/>`,
  ocean: (a) =>
    `<rect width="400" height="180" fill="${a}"/><g stroke="${PAPER}" opacity=".2">${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 50} 0v180M0 ${i * 25}h400"/>`).join('')}</g>
    <path d="M70 108q40-30 90-20t80 18 70 14q-20 14-60 6t-60-12-60 0-60-6z" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <circle cx="170" cy="103" r="70" fill="none" stroke="#e0604a" stroke-width="3" stroke-dasharray="9 7"/><circle cx="170" cy="103" r="4" fill="#e0604a"/>
    <g fill="${PAPER}" stroke="${INK}"><path d="m318 40 34 6 10 9-44-3zM330 32h9v12h-9zM40 150l34 6 10 9-44-3zM52 142h9v12h-9z"/></g>`,
  radar: (a) =>
    `<rect width="400" height="180" fill="${INK}"/><g fill="none" stroke="${PAPER}" opacity=".35"><circle cx="200" cy="92" r="80"/><circle cx="200" cy="92" r="54"/><circle cx="200" cy="92" r="28"/><path d="M120 92h160M200 12v160"/></g>
    <path d="M200 92 262 41a80 80 0 0 1 18 51z" fill="${a}" opacity=".8"/>
    <g fill="#ffcf6b"><circle cx="236" cy="62" r="4"/><circle cx="248" cy="74" r="3"/><circle cx="225" cy="50" r="3"/></g>
    <g fill="${a}"><rect x="24" y="40" width="70" height="26"/><rect x="306" y="120" width="70" height="26"/></g>
    <g fill="${PAPER}" font-family="monospace" font-size="13" text-anchor="middle"><text x="59" y="58">LAUNCH</text><text x="341" y="138">CHECK</text></g>`,
  court: (a) =>
    `<rect width="400" height="180" fill="${a}" opacity=".2"/><path d="M90 58 200 14l110 44z" fill="${a}"/><path d="M84 58h232v10H84z" fill="${INK}"/>
    <g fill="${PAPER}" stroke="${INK}" stroke-width="2">${[104, 146, 188, 230, 272].map((x) => `<rect x="${x}" y="68" width="24" height="82"/>`).join('')}</g>
    <path d="M74 150h252v10H74zM60 160h280v12H60z" fill="${INK}"/>
    <g stroke="${INK}" stroke-width="3" fill="none"><path d="M200 26v26M180 34h40M180 34l-8 14h16zM220 34l-8 14h16z" stroke="${PAPER}"/></g>`,
  track: (a) =>
    `<circle cx="200" cy="70" r="46" fill="${a}" opacity=".35"/><path d="M0 110h400v70H0z" fill="#a4502f"/>
    <g stroke="${PAPER}" stroke-width="2">${[126, 144, 164].map((y) => `<path d="M0 ${y}h400"/>`).join('')}</g>
    <g stroke="${INK}" stroke-width="10" stroke-linecap="round" fill="none"><path d="M205 64 188 98l28 20-4 34M188 98l-24 26-32 2M202 72l26 14 18-14M200 72l-28-4-12 18"/></g>
    <circle cx="214" cy="46" r="12" fill="${INK}"/><g stroke="${INK}" stroke-width="3" opacity=".5"><path d="M60 62h60M40 82h80M76 102h50"/></g>`,
  generic: (a) =>
    `<g stroke="${a}" stroke-width="5" opacity=".3">${rays(200, 150)}</g><circle cx="200" cy="150" r="32" fill="${a}"/><path d="M0 150h400v30H0z" fill="${INK}"/>`,
};

export const art = (key: ArtKey, accent: string): string =>
  `<svg class="art" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="400" height="180" fill="${PAPER}"/>${(SCENES[key] ?? SCENES.generic)(accent)}</svg>`;
