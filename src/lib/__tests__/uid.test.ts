import { describe, it, expect } from 'vitest';
import { uid } from '@/lib/uid';

describe('uid', () => {
  it('generates unique ids', () => {
    const ids = new Set(Array.from({ length: 100 }, () => uid()));
    expect(ids.size).toBe(100);
  });

  it('returns a string', () => {
    expect(typeof uid()).toBe('string');
  });
});
