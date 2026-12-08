import React, { useState, useEffect } from 'react';

export default function MazeReward({ onPlayAgain, onBack }) {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev === 0 ? 1 : 0));
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={`relative flex flex-col items-center justify-between min-h-dvh w-full transition-colors duration-1000 px-4 py-8 select-none ${
        sceneIdx === 0
          ? 'bg-gradient-to-b from-[#1e1b4b] via-[#312e81] to-[#4c1d95]'
          : 'bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#312e81]'
      }`}
    >
      <div className="w-full max-w-md flex justify-between items-start px-4 pt-4">
        <span className="text-xl animate-pulse">✨ 🌠</span>
        <div className="w-12 h-12 rounded-full bg-amber-100 shadow-[0_0_25px_#fef3c7]" />
      </div>

      <div className="flex flex-col items-center my-auto">
        <p className="text-xs sm:text-sm font-mono text-pink-200 mb-6 tracking-wide animate-pulse">
          {sceneIdx === 0 ? 'Under the same night sky...' : 'Always by your side 🐾'}
        </p>

        <svg viewBox="0 0 220 140" className="w-64 h-44 drop-shadow-2xl">
          <polygon points="0,120 220,105 220,140 0,140" fill="#1e1b4b" />
          <g transform="translate(65, 55)">
            <ellipse cx="20" cy="42" rx="14" ry="22" fill="#09090b" />
            <circle cx="20" cy="18" r="12" fill="#09090b" />
            <polygon points="10,12 13,0 19,10" fill="#09090b" />
            <polygon points="30,12 27,0 21,10" fill="#09090b" />
            <path d="M10 58 Q-5 55 2 38" stroke="#09090b" strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>
          <g transform="translate(105, 58)">
            <ellipse cx="20" cy="40" rx="13" ry="20" fill="#ffffff" />
            <circle cx="20" cy="17" r="11" fill="#ffffff" />
            <polygon points="11,11 14,0 19,9" fill="#ffffff" />
            <polygon points="29,11 26,0 21,9" fill="#ffffff" />
            <path d="M28 55 Q42 52 36 35" stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      <div className="flex flex-col items-center gap-3 z-10">
        <button
          type="button"
          onClick={onPlayAgain}
          className="px-6 py-2 rounded-full bg-pink-500 text-white text-xs font-bold shadow-lg hover:bg-pink-400 cursor-pointer"
        >
          Play Again 💞
        </button>
        <button type="button" onClick={onBack} className="text-xs text-pink-200/80 underline cursor-pointer">
          ← Back to Menu
        </button>
      </div>
    </div>
  );
}
