import { describe, it, expect, vi, afterEach } from 'vitest';
import { render } from '@testing-library/react';

const setTheme = vi.fn();
vi.mock('next-themes', () => ({ useTheme: () => ({ setTheme }) }));

import * as mod from '@/components/ThemeSync';
const ThemeSync = ((mod as Record<string, unknown>).default ?? (mod as Record<string, unknown>).ThemeSync) as React.ComponentType;

const realParent = window.parent;
afterEach(() => {
  Object.defineProperty(window, 'parent', { value: realParent, configurable: true });
  setTheme.mockClear();
});

describe('ThemeSync', () => {
  it('announces to an embedding page that it is ready', () => {
    const postMessage = vi.fn();
    Object.defineProperty(window, 'parent', { value: { postMessage }, configurable: true });
    render(<ThemeSync />);
    expect(postMessage).toHaveBeenCalledWith({ type: 'THEME_READY' }, '*');
  });

  it('applies only valid themes', () => {
    render(<ThemeSync />);
    window.dispatchEvent(new MessageEvent('message', { data: { type: 'SET_THEME', theme: 'dark' } }));
    window.dispatchEvent(new MessageEvent('message', { data: { type: 'SET_THEME', theme: 'evil' } }));
    expect(setTheme.mock.calls).toEqual([['dark']]);
  });
});
