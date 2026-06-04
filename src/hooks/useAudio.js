import { useState, useRef, useCallback } from 'react';

export function useAudio() {
  const audioRef = useRef(new Audio());
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentSurah, setCurrentSurah] = useState(null);
  const [currentReciter, setCurrentReciter] = useState(null);

  const play = useCallback((surah, reciter) => {
    const audio = audioRef.current;
    const url = `https://cdn.islamic.network/quran/audio-surah/128/${reciter.id}/${surah.id}.mp3`;

    if (currentSurah?.id === surah.id && currentReciter?.id === reciter.id) {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
      return;
    }

    audio.pause();
    setLoading(true);
    setPlaying(false);
    setCurrentSurah(surah);
    setCurrentReciter(reciter);
    audio.src = url;

    audio.oncanplaythrough = () => {
      setLoading(false);
      audio.play().then(() => setPlaying(true)).catch(() => {
        setPlaying(false);
        setLoading(false);
      });
    };

    audio.onerror = () => {
      setLoading(false);
      setPlaying(false);
    };

    audio.onended = () => setPlaying(false);
    audio.load();
  }, [currentSurah, currentReciter, playing]);

  const stop = useCallback(() => {
    audioRef.current.pause();
    setPlaying(false);
  }, []);

  return { playing, loading, currentSurah, play, stop };
}
