import React, { useState } from 'react';
import { SURAHS } from '../data/surahs';
import { RECITERS } from '../data/reciters';
import { useAudio } from '../hooks/useAudio';
import SurahCard from '../components/SurahCard';
import NowPlaying from '../components/NowPlaying';

export default function QuranPage({ t }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('الكل'); // الكل / مكية / مدنية
  const [selectedReciter, setSelectedReciter] = useState(RECITERS[0]);
  const { playing, loading, currentSurah, play } = useAudio();

  const filtered = SURAHS.filter(s => {
    const matchSearch = s.name.includes(search)
      || s.nameEn.toLowerCase().includes(search.toLowerCase())
      || String(s.id).includes(search);
    const matchFilter = filter === 'الكل' || s.type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      {/* Bismillah */}
      <div style={{
        textAlign: 'center',
        padding: '1.75rem 1rem',
        marginBottom: '1.5rem',
        background: t.accentLight,
        borderRadius: 16,
        border: `1px solid ${t.accentBorder}`,
      }}>
        <div style={{ fontSize: 32, color: t.gold, marginBottom: 6, lineHeight: 1.6 }}>
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </div>
        <div style={{ color: t.muted, fontSize: 13 }}>
          ١١٤ سورة · ٦٢٣٦ آية · ٣٠ جزءاً
        </div>
      </div>

      {/* Reciter */}
      <div style={{
        background: t.card,
        borderRadius: 12,
        border: `1px solid ${t.cardBorder}`,
        padding: '1rem 1.25rem',
        marginBottom: '1.25rem',
      }}>
        <div style={{ fontSize: 12, color: t.muted, marginBottom: 10 }}>اختر القارئ</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {RECITERS.map(r => (
            <button
              key={r.id}
              onClick={() => setSelectedReciter(r)}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                border: `1px solid ${selectedReciter.id === r.id ? t.accent : t.cardBorder}`,
                background: selectedReciter.id === r.id ? t.accentLight : 'transparent',
                color: selectedReciter.id === r.id ? t.accent : t.muted,
                cursor: 'pointer',
                fontSize: 13,
                fontFamily: 'inherit',
                transition: 'all 0.2s',
              }}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      {/* Search + Filter */}
      <div style={{ display: 'flex', gap: 10, marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 ابحث بالاسم أو الرقم..."
          style={{
            flex: 1, minWidth: 180,
            padding: '11px 16px',
            borderRadius: 10,
            border: `1px solid ${t.cardBorder}`,
            background: t.card,
            color: t.text,
            fontSize: 15,
            fontFamily: 'inherit',
            outline: 'none',
          }}
        />
        {['الكل', 'مكية', 'مدنية'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '11px 18px',
              borderRadius: 10,
              border: `1px solid ${filter === f ? t.accent : t.cardBorder}`,
              background: filter === f ? t.accentLight : t.card,
              color: filter === f ? t.accent : t.muted,
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: 14,
              transition: 'all 0.2s',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Now Playing */}
      <NowPlaying
        surah={currentSurah}
        reciter={selectedReciter}
        playing={playing}
        loading={loading}
        onToggle={() => currentSurah && play(currentSurah, selectedReciter)}
        t={t}
      />

      {/* Results count */}
      <div style={{ fontSize: 13, color: t.muted, marginBottom: 12 }}>
        {filtered.length} سورة
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: 12,
      }}>
        {filtered.map(s => (
          <SurahCard
            key={s.id}
            surah={s}
            isPlaying={currentSurah?.id === s.id && playing}
            isLoading={currentSurah?.id === s.id && loading}
            onPlay={() => play(s, selectedReciter)}
            t={t}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: t.muted }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <div>لا توجد نتائج لـ "{search}"</div>
        </div>
      )}
    </div>
  );
}
