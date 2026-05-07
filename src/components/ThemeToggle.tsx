'use client';

import { useThemeStore } from '@/store/themeStore';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => {
        const themes: Array<'light' | 'dark' | 'system'> = ['light', 'dark', 'system'];
        const currentIndex = themes.indexOf(theme);
        const nextTheme = themes[(currentIndex + 1) % themes.length];
        setTheme(nextTheme);
      }}
      className="p-2 rounded-lg bg-gray-200 dark:bg-slate-800 text-slate-900 dark:text-slate-50 hover:bg-gray-300 dark:hover:bg-slate-700 transition-colors"
      title={`Current theme: ${theme}`}
      aria-label="Toggle theme"
    >
      {theme === 'light' && '☀️'}
      {theme === 'dark' && '🌙'}
      {theme === 'system' && '🖥️'}
    </button>
  );
}
