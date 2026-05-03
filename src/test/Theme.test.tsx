import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTheme } from '../hooks/useTheme';

describe('useTheme', () => {
  it('returns default theme', () => {
    const { result } = renderHook(() => useTheme());
    expect(['light', 'dark']).toContain(result.current.theme);
  });

  it('toggles theme', () => {
    const { result } = renderHook(() => useTheme());
    const initial = result.current.theme;
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).toBe(initial === 'dark' ? 'light' : 'dark');
  });

  it('isDark is consistent with theme', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.isDark).toBe(result.current.theme === 'dark');
  });
});
