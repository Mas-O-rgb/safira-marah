import React, { useState } from 'react';
import PuzzleLogin from './components/PuzzleLogin';
import LoveTreePage from './components/LoveTreePage';
import MiniGamesHub from './components/MiniGamesHub';

function App() {
  const [page, setPage] = useState('puzzle');

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden">
      {page === 'puzzle' && <PuzzleLogin onComplete={() => setPage('tree')} />}

      {page === 'tree' && (
        <>
          <LoveTreePage />
          <button
            type="button"
            onClick={() => setPage('games')}
            className="fixed bottom-5 right-5 z-40 px-4 py-2 rounded-full bg-rose-600 text-white text-xs font-semibold shadow-lg hover:bg-rose-500 active:scale-95 transition-all cursor-pointer"
          >
            Mini Games 🎮
          </button>
        </>
      )}

      {page === 'games' && <MiniGamesHub onBackToTree={() => setPage('tree')} />}
    </main>
  );
}

export default App;
