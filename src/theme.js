export function getTheme(dark) {
  return {
    bg:          dark ? '#0d1117' : '#faf8f3',
    card:        dark ? '#161b22' : '#ffffff',
    cardBorder:  dark ? '#30363d' : '#e8e0d0',
    text:        dark ? '#e6edf3' : '#1a1410',
    muted:       dark ? '#8b949e' : '#8a7968',
    accent:      '#1d6a4a',
    accentHover: '#165a3d',
    accentLight: dark ? '#0d2e1f' : '#e8f4ee',
    accentBorder:dark ? '#1d6a4a88' : '#b5d9c5',
    gold:        '#c9a227',
    success:     '#22c55e',
    danger:      '#ef4444',
  };
}
