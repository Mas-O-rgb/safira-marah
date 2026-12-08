import React, { useState } from 'react';
import MazeGame from './MazeGames';
import CatchLetterGame from './CatchLetterGame';

export default function MiniGamesHub({ onBackToTree }) {
  const [activeGame, setActiveGame] = useState(null);

  if (activeGame === 'catch') {
    return (
      <div className="min-h-dvh w-full bg-gradient-to-b from-[#fff5f7] via-[#ffeef2] to-[#dbeafe] flex flex-col items-center justify-center px-4 py-10">
        <CatchLetterGame onBack={() => setActiveGame(null)} />
      </div>
    );
  }

  if (activeGame === 'maze') {
    return <MazeGame onBack={() => setActiveGame(null)} />;
  }

  return (
    <div className="min-h-dvh w-full bg-gradient-to-b from-[#fff5f7] via-[#ffeef2] to-[#dbeafe] flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-1">
          Mini Games 🎮
        </h2>
        <p className="text-xs font-serif italic text-rose-400 mb-1">
          Game buat Safiraaa 💖
        </p>
        <p className="text-xs font-serif italic text-rose-400 mb-1">
          Dimainin sampe selesai yaa piwww!!!
        </p>

        <div className="flex flex-col gap-3">
          {/* Pilihan 1: Tangkap Surat Cinta */}
          <button
            type="button"
            onClick={() => setActiveGame('catch')}
            className="w-full bg-white/95 hover:bg-white rounded-2xl p-4 shadow-md border border-rose-100 flex items-center gap-3.5 text-left transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-rose-100 flex items-center justify-center text-xl shrink-0">
              💌
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800">
                Tangkap Surat Cinta
              </h3>
              <p className="text-[11px] text-gray-500">
                Kumpulkan 10 amplop cinta yang jatuh
              </p>
            </div>
          </button>

          {/* Pilihan 2: Find Me in the Maze */}
          <button
            type="button"
            onClick={() => setActiveGame('maze')}
            className="w-full bg-white/95 hover:bg-white rounded-2xl p-4 shadow-md border border-rose-100 flex items-center gap-3.5 text-left transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-pink-100 flex items-center justify-center text-xl shrink-0">
              💖
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800">
                Kucing ngablu
              </h3>
              <p className="text-[11px] text-gray-500">
                Kucing tersesat di labirin, bantuin dong piw 🐱💗
              </p>
            </div>
          </button>
        </div>

        <button
          type="button"
          onClick={onBackToTree}
          className="mt-6 text-xs font-serif italic text-rose-500 hover:underline cursor-pointer"
        >
          ← Back to Love Tree
        </button>
      </div>
    </div>
  );
}
