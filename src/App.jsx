import React, { useState, useRef, useEffect } from 'react';
import PuzzleLogin from './components/PuzzleLogin';
import DigitalFlowersPage from './components/DigitalFlowersPage';
import LoveTreePage from './components/LoveTreePage';
import MiniGamesHub from './components/MiniGamesHub';

function App() {
  const [page, setPage] = useState('puzzle');
  const audioRef = useRef(null);

  const playBacksound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    if (audio.paused) {
      audio.play().catch(() => {});
    }
  };

  useEffect(() => {
    playBacksound();

    const unlockAudio = () => {
      playBacksound();
      if (audioRef.current && !audioRef.current.paused) {
        window.removeEventListener('pointerdown', unlockAudio);
        window.removeEventListener('touchstart', unlockAudio);
        window.removeEventListener('click', unlockAudio);
      }
    };

    window.addEventListener('pointerdown', unlockAudio);
    window.addEventListener('touchstart', unlockAudio);
    window.addEventListener('click', unlockAudio);

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
    };
  }, [page]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (page === 'games') {
      audio.pause();
    } else {
      playBacksound();
    }
  }, [page]);

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden">
      <audio ref={audioRef} src="/Rizky-Febian&Adrian-Khalif-Alamak.mp3" autoPlay loop playsInline preload="auto" />

      {page === 'puzzle' && (
        <PuzzleLogin
          onComplete={() => {
            playBacksound();
            setPage('flowers');
          }}
        />
      )}

      {page === 'flowers' && <DigitalFlowersPage onComplete={() => setPage('tree')} />}

      {page === 'tree' && <LoveTreePage onOpenGames={() => setPage('games')} />}

      {page === 'games' && <MiniGamesHub onBackToTree={() => setPage('tree')} />}
    </main>
  );
}

export default App;
