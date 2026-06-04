import React, { useState } from 'react';
import { ADHKAR } from '../data/adhkar';

export default function AdhkarPage({ t }) {
  const [counts, setCounts] = useState(ADHKAR.map(() => 0));
  const [activeCategory, setActiveCategory] = useState('الكل');

  const categories = ['الكل', ...new Set(ADHKAR.map(d => d.category))];

  const filtered = activeCategory === 'الكل'
    ? ADHKAR
    : ADHKAR.filter(d => d.category === activeCategory);

  const increment = idx => {
    const globalIdx = ADHKAR.indexOf(filtered[idx]);
    setCounts(prev => {
      const next = [...prev];
      next[globalIdx] = next[globalIdx] >= ADHKAR[globalIdx].count
        ? 0
        : next[globalIdx] + 1;
      return next;
    });
  };

  const reset = () => setCounts(ADHKAR.map(() => 0));

  const totalDone = counts.filter((c, i) => c >= ADHKAR[i].count).length;

  return (
    <div>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
        <div style={{ fontSize: 26, fontWeight: 700, color: t.accent }}>الأذكار والتسبيح</div>
        <div style={{ color: t.muted, fontSize: 14, marginTop: 4 }}>
          اضغط على الذكر للعد · {totalDone}/{ADHKAR.length} مكتمل
        </div>
      </div>

      {/* Progress bar overall */}
      <div style={{
        height: 6, borderRadius: 3,
        background: t.cardBorder,
        marginBottom: '1.5rem',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${(totalDone / ADHKAR.length) * 100}%`,
          background: t.accent,
          borderRadius: 3,
          transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Category filter */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            style={{
              padding: '7px 16px',
              borderRadius: 20,
              border: `1px solid ${activeCategory === c ? t.accent : t.cardBorder}`,
              background: activeCategory === c ? t.accentLight : 'transparent',
              color: activeCategory === c ? t.accent : t.muted,
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: 13,
              transition: 'all 0.2s',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Dhikr cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: 16,
      }}>
        {filtered.map((d, i) => {
          const globalIdx = ADHKAR.indexOf(d);
          const count = counts[globalIdx];
          const done = count >= d.count;
          const pct = Math.min((count / d.count) * 100, 100);

          return (
            <div
              key={i}
              onClick={() => increment(i)}
              style={{
                background: t.card,
                borderRadius: 16,
                border: `1px solid ${done ? t.accent : t.cardBorder}`,
                padding: '1.5rem',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.2s',
                userSelect: 'none',
                position: 'relative',
                overflow: 'hidden',
                transform: 'scale(1)',
              }}
              onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
              onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              {done && (
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `${t.accent}1a`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 52, borderRadius: 16,
                  pointerEvents: 'none',
                }}>
                  ✅
                </div>
              )}

              <div style={{ fontSize: 11, color: t.muted, marginBottom: 8, letterSpacing: 1 }}>
                {d.meaning}
              </div>
              <div style={{
                fontSize: 22, fontWeight: 700, color: t.text,
                marginBottom: 16, lineHeight: 1.7,
              }}>
                {d.text}
              </div>

              <div style={{ fontSize: 44, fontWeight: 700, color: t.accent, marginBottom: 4 }}>
                {count}
              </div>
              <div style={{ color: t.muted, fontSize: 13, marginBottom: 14 }}>
                من {d.count}
              </div>

              <div style={{
                height: 6, borderRadius: 3,
                background: t.cardBorder,
                overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%',
                  width: `${pct}%`,
                  background: done ? t.success : t.accent,
                  borderRadius: 3,
                  transition: 'width 0.3s ease',
                }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Reset */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button
          onClick={reset}
          style={{
            padding: '10px 28px',
            borderRadius: 10,
            border: `1px solid ${t.cardBorder}`,
            background: 'transparent',
            color: t.muted,
            cursor: 'pointer',
            fontFamily: 'inherit',
            fontSize: 14,
            transition: 'all 0.2s',
          }}
        >
          🔄 إعادة تعيين الجميع
        </button>
      </div>
    </div>
  );
}
