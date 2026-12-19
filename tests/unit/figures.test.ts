import { describe, expect, it } from 'vitest';
import { figures } from '../../src/figures';
import template from '../../src/figures/_template';
import { validate } from '../../src/validate';

describe('figure data', () => {
  it('has the six launch figures with unique ids', () => {
    expect(figures.length).toBeGreaterThanOrEqual(6);
    expect(new Set(figures.map((f) => f.id)).size).toBe(figures.length);
  });

  it.each([...figures, template].map((f) => [f.id, f] as const))('%s is valid', (_id, figure) => {
    expect(validate(figure)).toEqual([]);
  });
});
