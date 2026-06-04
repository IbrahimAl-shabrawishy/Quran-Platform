import React, { useState } from 'react';
import { useDarkMode } from './hooks/useDarkMode';
import { getTheme } from './theme';
import Header from './components/Header';
import Nav from './components/Nav';
import QuranPage from './pages/QuranPage';
import AdhkarPage from './pages/AdhkarPage';
import PrayerPage from './pages/PrayerPage';

export default function App() {
  const { dark, toggle } = useDarkMode();
  const [tab, setTab] = useState('quran');
  const t = getTheme(dark);

  return (
    <div
      dir="rtl"
      style={{
        minHeight: '100vh',
        background: t.bg,
        color: t.text,
        fontFamily: "'Amiri', 'Scheherazade New', serif",
        transition: 'background 0.3s, color 0.3s',
      }}
    >
      <Header dark={dark} onToggleDark={toggle} t={t} />
      <Nav tab={tab} onTabChange={setTab} t={t} />

      <main style={{ maxWidth: 960, margin: '0 auto', padding: '1.5rem 1rem' }}>
        {tab === 'quran'  && <QuranPage  t={t} />}
        {tab === 'adhkar' && <AdhkarPage t={t} />}
        {tab === 'prayer' && <PrayerPage t={t} />}
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        color: t.muted,
        fontSize: 13,
        borderTop: `1px solid ${t.cardBorder}`,
        marginTop: '3rem',
      }}>
        <div style={{ color: t.gold, fontSize: 22, marginBottom: 8 }}>﷽</div>
        <div>منصة القرآن الكريم · جميع الحقوق محفوظة</div>
      </footer>
    </div>
  );
}
