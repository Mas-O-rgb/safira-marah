import React, { useState } from 'react';
import MazeGames from './MazeGames';

export default function MiniGamesHub({ onBackToTree }) {
  const [selected, setSelected] = useState(null);

  if (selected === 'maze') {
    return <MazeGames onBack={() => setSelected(null)} />;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh w-full bg-gradient-to-b from-[#fff5f7] to-[#fce7f3] px-5 py-10 select-none">
      <p className="text-xs italic text-rose-400 font-serif mb-1">for my favorite person</p>
      <h1 className="text-2xl sm:text-3xl font-serif font-bold text-rose-800 mb-2">Mini Games 🎮</h1>
      <p className="text-xs text-gray-500 mb-7 text-center">Play the cute maze game to unlock a little surprise</p>

      <div className="w-full max-w-sm flex flex-col gap-3.5">
        <button
          type="button"
          onClick={() => setSelected('maze')}
          className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-md border border-pink-100 hover:scale-102 active:scale-98 transition-transform text-left cursor-pointer"
        >
          <span className="text-3xl">🧩</span>
          <div>
            <h3 className="text-sm font-bold text-gray-800">Find Me in the Maze</h3>
            <p className="text-xs text-gray-500">Reach the exit for a starry night reward</p>
          </div>
        </button>
      </div>

      {onBackToTree && (
        <button type="button" onClick={onBackToTree} className="mt-8 text-xs text-rose-500 underline font-serif cursor-pointer">
          ← Back to Love Tree
        </button>
      )}
    </div>
  );
}
