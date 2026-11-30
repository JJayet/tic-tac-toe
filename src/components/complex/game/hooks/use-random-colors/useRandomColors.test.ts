import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useRandomColors } from './useRandomColors';

describe('useRandomColors', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should not define any color on mount', () => {
    const { result } = renderHook(() => useRandomColors());

    expect(result.current.boardColor).toBeUndefined();
    expect(result.current.symbolColor).toBeUndefined();
  });

  it('should draw the board color then the symbol color independently on reroll', () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.999)
      .mockReturnValueOnce(0.999)
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0.5);

    const { result } = renderHook(() => useRandomColors());

    act(() => {
      result.current.handleReroll();
    });

    expect(result.current.boardColor).toBe('rgb(0, 128, 255)');
    expect(result.current.symbolColor).toBe('rgb(255, 0, 128)');
  });

  it('should accept two successive identical draws', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    const { result } = renderHook(() => useRandomColors());

    act(() => {
      result.current.handleReroll();
    });
    act(() => {
      result.current.handleReroll();
    });

    expect(result.current.boardColor).toBe('rgb(0, 0, 0)');
    expect(result.current.symbolColor).toBe('rgb(0, 0, 0)');
  });
});
