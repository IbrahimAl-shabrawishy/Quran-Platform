import { useState, useEffect } from 'react';

const DAMIETTA = { lat: 31.4165, lng: 31.8133, name: 'دمياط، مصر' };

function toMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export function usePrayerTimes() {
  const [times, setTimes] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const today = new Date();
    const url = `https://api.aladhan.com/v1/timings/${Math.floor(today.getTime()/1000)}?latitude=${DAMIETTA.lat}&longitude=${DAMIETTA.lng}&method=5`;

    fetch(url)
      .then(r => r.json())
      .then(data => {
        const t = data.data.timings;
        const prayers = [
          { name: 'الفجر',   icon: '🌅', time: t.Fajr   },
          { name: 'الشروق',  icon: '☀️', time: t.Sunrise },
          { name: 'الظهر',   icon: '🌤', time: t.Dhuhr  },
          { name: 'العصر',   icon: '🌇', time: t.Asr    },
          { name: 'المغرب',  icon: '🌆', time: t.Maghrib },
          { name: 'العشاء',  icon: '🌙', time: t.Isha   },
        ];
        setTimes(prayers);
      })
      .catch(() => {
        // fallback static times
        setTimes([
          { name: 'الفجر',   icon: '🌅', time: '04:32' },
          { name: 'الشروق',  icon: '☀️', time: '06:02' },
          { name: 'الظهر',   icon: '🌤', time: '12:15' },
          { name: 'العصر',   icon: '🌇', time: '15:45' },
          { name: 'المغرب',  icon: '🌆', time: '18:28' },
          { name: 'العشاء',  icon: '🌙', time: '19:58' },
        ]);
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!times) return;
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const next = times.find(p => toMinutes(p.time) > currentMinutes) || times[0];
    setNextPrayer(next?.name);
  }, [times, now]);

  return { times, nextPrayer, now, location: DAMIETTA };
}
