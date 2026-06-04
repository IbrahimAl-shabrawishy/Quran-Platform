import React from 'react';

export default function Header({ dark, onToggleDark, t }) {
  return (
    <header style={{
      background: t.card,
      borderBottom: `1px solid ${t.cardBorder}`,
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: dark ? '0 1px 8px #0006' : '0 1px 4px #0001',
    }}>
      <div style={{
        maxWidth: 960,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 30, color: t.gold }}>☽</span>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: t.accent, lineHeight: 1 }}>
              القرآن الكريم
            </div>
            <div style={{ fontSize: 11, color: t.muted, letterSpacing: 1 }}>
              Quran Platform
            </div>
          </div>
        </div>

        <button
          onClick={onToggleDark}
          title={dark ? 'وضع النهار' : 'الوضع الليلي'}
          style={{
            background: t.accentLight,
            border: `1px solid ${t.cardBorder}`,
            borderRadius: 8,
            padding: '6px 14px',
            cursor: 'pointer',
            color: t.text,
            fontSize: 18,
            transition: 'all 0.2s',
          }}
        >
          {dark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
