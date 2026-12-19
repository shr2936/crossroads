import type { Claim } from './types';

/** Short constructors so figure files stay readable. */
export const doc = (text: string, ...sources: string[]): Claim => ({ text, evidence: 'documented', sources });
export const debated = (text: string, ...sources: string[]): Claim => ({ text, evidence: 'debated', sources });
export const spec = (text: string): Claim => ({ text, evidence: 'speculative' });
