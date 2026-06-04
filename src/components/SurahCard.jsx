import React from 'react';

export default function SurahCard({ surah, isPlaying, isLoading, onPlay, t }) {
  const active = isPlaying;

  return (
    <div
      style={{
        background: t.card,
        borderRadius: 12,
        border: `1px solid ${active ? t.accent : t.cardBorder}`,
        padding: '1rem',
        transition: 'border-color 0.2s, transform 0.15s',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = t.accent}
      onMouseLeave={e => e.currentTarget.style.borderColor = active ? t.accent : t.cardBorder}
    >
      {/* Ghost number */}
      <div style={{
        position: 'absolute', top: 6, left: 8,
        fontSize: 38, fontWeight: 700, lineHeight: 1,
        color: 'rgba(128,128,128,0.07)', pointerEvents: 'none',
        userSelect: 'none',
      }}>
        {surah.id}
      </div>

      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: t.accentLight,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, color: t.accent, fontWeight: 700,
        }}>
          {surah.id}
        </div>
        <span style={{
          fontSize: 11, padding: '2px 8px', borderRadius: 10,
          background: surah.type === 'مكية'
            ? (t.bg === '#0d1117' ? '#2a1a0a' : '#fff3e0')
            : (t.bg === '#0d1117' ? '#0d1a2a' : '#e3f2fd'),
          color: surah.type === 'مكية' ? t.gold : '#1565c0',
        }}>
          {surah.type}
        </span>
      </div>

      <div style={{ fontSize: 22, fontWeight: 700, color: t.text, marginBottom: 3 }}>
        {surah.name}
      </div>
      <div style={{ fontSize: 12, color: t.muted, marginBottom: 10 }}>
        {surah.nameEn} · {surah.verses} آية · جزء {surah.juz}
      </div>

      <button
        onClick={onPlay}
        style={{
          width: '100%',
          padding: '8px',
          borderRadius: 8,
          border: `1px solid ${active ? t.accent : t.cardBorder}`,
          background: active ? t.accent : t.accentLight,
          color: active ? '#fff' : t.accent,
          cursor: 'pointer',
          fontSize: 13,
          fontFamily: 'inherit',
          transition: 'all 0.2s',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
        }}
      >
        {isLoading ? '⏳ جارٍ التحميل...' : active ? '⏸ إيقاف' : '▶ استماع'}
      </button>
    </div>
  );
}
