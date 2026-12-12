import { describe, expect, it } from '@jest/globals';

import { parseDescription } from './description';

describe('parseDescription', () => {
  it('returns a string description', () => {
    expect(parseDescription('  A book description.  ')).toBe(
      'A book description.',
    );
  });

  it('reads a description object value', () => {
    expect(parseDescription({ value: '  Another description. ' })).toBe(
      'Another description.',
    );
  });

  it('returns an empty string when the description is missing', () => {
    expect(parseDescription(undefined)).toBe('');
  });
});
