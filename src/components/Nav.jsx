import React from 'react';

const TABS = [
  { id: 'quran',  label: '📖 القرآن'  },
  { id: 'adhkar', label: '📿 الأذكار' },
  { id: 'prayer', label: '🕌 الصلاة'  },
];

export default function Nav({ tab, onTabChange, t }) {
  return (
    <nav style={{ background: t.card, borderBottom: `1px solid ${t.cardBorder}` }}>
      <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex' }}>
        {TABS.map(tb => (
          <button
            key={tb.id}
            onClick={() => onTabChange(tb.id)}
            style={{
              padding: '14px 24px',
              background: 'none',
              border: 'none',
              borderBottom: tab === tb.id ? `3px solid ${t.accent}` : '3px solid transparent',
              color: tab === tb.id ? t.accent : t.muted,
              cursor: 'pointer',
              fontSize: 15,
              fontFamily: 'inherit',
              fontWeight: tab === tb.id ? 700 : 400,
              transition: 'all 0.2s',
            }}
          >
            {tb.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
