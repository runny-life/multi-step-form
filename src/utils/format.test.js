import { describe, expect, it } from 'vitest';
import { formatPrice } from './format';

describe('formatPrice', () => {
  it('formats monthly price', () => {
    expect(formatPrice(9, 'monthly')).toBe('$9/mo');
  });

  it('formats yearly price', () => {
    expect(formatPrice(90, 'yearly')).toBe('$90/yr');
  });
});
