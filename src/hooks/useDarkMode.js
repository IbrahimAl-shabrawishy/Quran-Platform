import { useState, useEffect } from 'react';

export function useDarkMode() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('quran-dark-mode');
    if (saved !== null) return JSON.parse(saved);
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    localStorage.setItem('quran-dark-mode', JSON.stringify(dark));
  }, [dark]);

  const toggle = () => setDark(d => !d);

  return { dark, toggle };
}
