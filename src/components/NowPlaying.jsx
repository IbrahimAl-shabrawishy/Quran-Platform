import React from 'react';

export default function NowPlaying({ surah, reciter, playing, loading, onToggle, t }) {
  if (!surah) return null;

  return (
    <div style={{
      background: t.accentLight,
      borderRadius: 12,
      border: `1px solid ${t.accentBorder}`,
      padding: '1rem 1.25rem',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, color: t.muted, marginBottom: 4 }}>
          {loading ? '⏳ جارٍ التحميل...' : '▶ يُشغَّل الآن'} · {reciter?.name}
        </div>
        <div style={{ fontSize: 20, color: t.accent, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          سورة {surah.name}
        </div>
        <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>
          {surah.verses} آية · {surah.type}
        </div>
      </div>
      <button
        onClick={onToggle}
        style={{
          flexShrink: 0,
          width: 48, height: 48,
          borderRadius: '50%',
          background: t.accent,
          border: 'none',
          color: '#fff',
          fontSize: 20,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.2s',
        }}
      >
        {loading ? '⏳' : playing ? '⏸' : '▶'}
      </button>
    </div>
  );
}
