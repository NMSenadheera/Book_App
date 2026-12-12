import { describe, expect, it } from '@jest/globals';

import { buildCoverUrl } from './coverUrl';

describe('buildCoverUrl', () => {
  it('builds a medium-size Open Library cover URL', () => {
    expect(buildCoverUrl(12345)).toBe(
      'https://covers.openlibrary.org/b/id/12345-M.jpg',
    );
  });

  it('returns null when the book has no valid cover ID', () => {
    expect(buildCoverUrl(undefined)).toBeNull();
    expect(buildCoverUrl(null)).toBeNull();
    expect(buildCoverUrl(Number.NaN)).toBeNull();
  });
});
