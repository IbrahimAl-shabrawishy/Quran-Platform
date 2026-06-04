import React, { useState, useEffect } from 'react';
import { usePrayerTimes } from '../hooks/usePrayerTimes';

export default function PrayerPage({ t }) {
  const { times, nextPrayer, now, location } = usePrayerTimes();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const timeStr = currentTime.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = currentTime.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div>
      {/* Clock Banner */}
      <div style={{
        background: `linear-gradient(135deg, ${t.accent}, #0f4a34)`,
        borderRadius: 20,
        padding: '2rem',
        marginBottom: '1.5rem',
        color: '#fff',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: 13, opacity: 0.75, marginBottom: 6 }}>
          📍 {location.name}
        </div>
        <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: 2, marginBottom: 4, fontFamily: 'monospace' }}>
          {timeStr}
        </div>
        <div style={{ fontSize: 14, opacity: 0.8 }}>
          {dateStr}
        </div>
      </div>

      {/* Prayer Times Grid */}
      {times ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: 12,
          marginBottom: '1.5rem',
        }}>
          {times.map(p => {
            const isNext = p.name === nextPrayer;
            return (
              <div
                key={p.name}
                style={{
                  background: isNext ? t.accent : t.card,
                  borderRadius: 14,
                  border: `1px solid ${isNext ? t.accent : t.cardBorder}`,
                  padding: '1.25rem',
                  textAlign: 'center',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ fontSize: 26, marginBottom: 8 }}>{p.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: isNext ? '#fff' : t.text, marginBottom: 6 }}>
                  {p.name}
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: isNext ? '#d4f0e4' : t.accent }}>
                  {p.time}
                </div>
                {isNext && (
                  <div style={{ fontSize: 11, color: '#a0dfc0', marginTop: 6 }}>
                    الصلاة القادمة ⬆
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '2rem', color: t.muted }}>
          <div style={{ fontSize: 30, marginBottom: 8 }}>⏳</div>
          جارٍ تحميل مواقيت الصلاة...
        </div>
      )}

      {/* Qibla */}
      <div style={{
        background: t.card,
        borderRadius: 14,
        border: `1px solid ${t.cardBorder}`,
        padding: '1.25rem',
        marginBottom: '1rem',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}>
        <div style={{ fontSize: 42 }}>🧭</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, color: t.text }}>اتجاه القبلة</div>
          <div style={{ color: t.muted, fontSize: 13, marginTop: 4 }}>
            من دمياط · 158° جنوباً جنوب شرق · مسافة 1,180 كم
          </div>
        </div>
      </div>

      {/* Hijri Date */}
      <div style={{
        background: t.card,
        borderRadius: 14,
        border: `1px solid ${t.cardBorder}`,
        padding: '1.25rem',
        marginBottom: '1rem',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}>
        <div style={{ fontSize: 42 }}>📅</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, color: t.text }}>التاريخ الهجري</div>
          <div style={{ color: t.muted, fontSize: 13, marginTop: 4 }}>
            {new Intl.DateTimeFormat('ar-SA-u-ca-islamic', { year: 'numeric', month: 'long', day: 'numeric' }).format(currentTime)}
          </div>
        </div>
      </div>

      {/* Hadith */}
      <div style={{
        background: t.accentLight,
        borderRadius: 14,
        border: `1px solid ${t.accentBorder}`,
        padding: '1.75rem',
        textAlign: 'center',
      }}>
        <div style={{ color: t.gold, fontSize: 20, marginBottom: 12 }}>✦</div>
        <div style={{ fontSize: 19, lineHeight: 2, color: t.text }}>
          «الصَّلَاةُ عَلَى وَقْتِهَا»
        </div>
        <div style={{ color: t.muted, fontSize: 13, marginTop: 10 }}>
          أفضل الأعمال عند الله · متفق عليه
        </div>
      </div>
    </div>
  );
}
