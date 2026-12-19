/** Data schema for a playable figure. See docs/ADDING_A_FIGURE.md. */

/** documented: well attested. debated: historians or accounts disagree, or it is an interpretation.
 *  speculative: counterfactual, never presented as fact. */
export type Evidence = 'documented' | 'debated' | 'speculative';

export interface Claim {
  text: string;
  evidence: Evidence;
  /** Keys into Figure.sources. Required unless evidence is 'speculative'. */
  sources?: string[];
}

export interface Source { title: string; publisher: string; url: string }

export interface Option {
  id: string;
  label: string;
  /** Node the story moves to. */
  next: string;
  /** Change to each meter (meter id -> delta). Meters are a game device, not historical measurement. */
  effects?: Record<string, number>;
  /** What follows from this choice. Speculative unless this is the historical choice. */
  outcome: Claim[];
}

export interface DecisionNode {
  type: 'decision';
  /** Short label for the timeline and branch map. */
  short: string;
  date: string;
  title: string;
  /** The situation as the figure knew it at the time: no hindsight. */
  situation: Claim[];
  options: Option[];
  /** Ids from Figure.considerations offered as "why did you choose this?". */
  whys: string[];
  /** What the figure really did. Omit for a purely hypothetical ("what if") node. */
  actual?: { option: string; why: string; account: Claim[] };
}

export interface EndingNode {
  type: 'ending';
  short: string;
  date: string;
  title: string;
  /** true for the one ending that matches history. */
  historical: boolean;
  summary: Claim[];
}

export type StoryNode = DecisionNode | EndingNode;

export type ArtKey = 'salt' | 'cell' | 'ocean' | 'radar' | 'court' | 'track' | 'generic';

export interface Figure {
  id: string;
  order: number;
  name: string;
  role: string;
  period: string;
  tagline: string;
  art: ArtKey;
  accent: string;
  intro: Claim[];
  meters: { id: string; label: string; start: number }[];
  considerations: { id: string; label: string }[];
  start: string;
  nodes: Record<string, StoryNode>;
  /** "What really happened next". */
  afterwards: Claim[];
  sources: Record<string, Source>;
}
