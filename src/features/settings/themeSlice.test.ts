import { describe, expect, it } from '@jest/globals';

import reducer, { setThemeMode } from './themeSlice';

describe('theme reducer', () => {
  it('uses the system appearance by default', () => {
    expect(reducer(undefined, { type: 'unknown' }).mode).toBe('system');
  });

  it('sets and restores an explicit appearance', () => {
    const dark = reducer(undefined, setThemeMode('dark'));
    const light = reducer(dark, setThemeMode('light'));
    const system = reducer(light, setThemeMode('system'));

    expect(dark.mode).toBe('dark');
    expect(light.mode).toBe('light');
    expect(system.mode).toBe('system');
  });
});
