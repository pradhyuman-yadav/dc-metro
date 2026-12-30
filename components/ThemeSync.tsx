'use client';

import { useEffect } from 'react';
import { useTheme } from 'next-themes';

export function ThemeSync() {
  const { setTheme } = useTheme();
  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === 'SET_THEME' && (e.data.theme === 'dark' || e.data.theme === 'light')) {
        setTheme(e.data.theme);
      }
    };
    window.addEventListener('message', handler);
    // Tell an embedding page we are listening, so it can send its theme. Its own
    // 'load' event can fire before this component mounts. Carries no data.
    if (window.parent !== window) window.parent.postMessage({ type: 'THEME_READY' }, '*');
    return () => window.removeEventListener('message', handler);
  }, [setTheme]);
  return null;
}
