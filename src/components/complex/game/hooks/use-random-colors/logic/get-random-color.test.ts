import { afterEach, describe, expect, it, vi } from 'vitest';

import { getRandomColor } from './get-random-color';

describe('getRandomColor', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return rgb(0, 0, 0) when Math.random returns 0', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    expect(getRandomColor()).toBe('rgb(0, 0, 0)');
  });

  it('should return rgb(255, 255, 255) when Math.random returns a value close to 1', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.999);

    expect(getRandomColor()).toBe('rgb(255, 255, 255)');
  });

  it('should draw the red, green then blue channels in order', () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.999);

    expect(getRandomColor()).toBe('rgb(0, 128, 255)');
  });
});
