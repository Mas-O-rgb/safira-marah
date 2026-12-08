import React, { useState, useEffect } from 'react';
import MazeReward from './MazeReward';

const MAZE_ROWS = [
  '1111111111111',
  '1000100000101',
  '1010101110101',
  '1010001000001',
  '1011111011101',
  '1000000010001',
  '1110111110111',
  '1000100000101',
  '1011101111101',
  '1010001000001',
  '1010111011111',
  '1000000000001',
  '1111111111101',
];

const MAZE_GRID = MAZE_ROWS.map((row) => row.split('').map(Number));

// Avatar Kucing Pixel Putih (Pemain) & Kucing Pixel Hitam (Tujuan)
function MazeCatAvatar({ isBlack }) {
  const fill = isBlack ? '#09090b' : '#ffffff';
  const stroke = isBlack ? 'none' : '#9d174d';
  const eye = isBlack ? '#fde047' : '#ec4899';

  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-5 h-5 sm:w-6 sm:h-6">
      {/* Telinga & Kepala */}
      <path
        d="M3 2h2v2H3z M11 2h2v2h-2z M3 4h10v7H3z M2 6h12v4H2z"
        fill={fill}
        stroke={stroke}
        strokeWidth={isBlack ? 0 : 0.7}
      />
      {/* Mata & Hidung */}
      <rect x="5" y="7" width="1.5" height="1.5" fill={eye} />
      <rect x="9.5" y="7" width="1.5" height="1.5" fill={eye} />
      <rect x="7.2" y="9" width="1.6" height="1" fill="#f43f5e" />
      {/* Badan & Kaki */}
      <path d="M4 11h8v3H4z M4 14h2v1H4z M10 14h2v1h-2z" fill={fill} />
    </svg>
  );
}

export default function MazeGames({ onBack }) {
  const [step, setStep] = useState('intro');
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [player, setPlayer] = useState({ r: 1, c: 1 });

  const dodgeNo = () => setNoPos({ x: (Math.random() - 0.5) * 180, y: (Math.random() - 0.5) * 200 });

  const move = (dr, dc) => {
    if (step !== 'play') return;
    const nr = player.r + dr;
    const nc = player.c + dc;
    if (MAZE_GRID[nr]?.[nc] === 0) {
      setPlayer({ r: nr, c: nc });
      if (nr === 12 && nc === 11) setTimeout(() => setStep('dialog'), 200);
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowUp') move(-1, 0);
      if (e.key === 'ArrowDown') move(1, 0);
      if (e.key === 'ArrowLeft') move(0, -1);
      if (e.key === 'ArrowRight') move(0, 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const resetGame = () => {
    setPlayer({ r: 1, c: 1 });
    setNoPos({ x: 0, y: 0 });
    setStep('intro');
  };

  if (step === 'reward') {
    return <MazeReward onPlayAgain={resetGame} onBack={onBack} />;
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-dvh w-full overflow-hidden select-none">
      {step === 'intro' && (
        <div className="flex flex-col items-center justify-center min-h-dvh w-full bg-[#f5f3f4] px-4 text-center">
          <div className="text-6xl mb-3 animate-bounce">🐱💕</div>
          <h2 className="text-3xl font-bold text-gray-800">Hello</h2>
          <h1 className="text-4xl font-extrabold text-[#9d174d] mb-2">My Baby!</h1>
          <p className="text-sm text-gray-500 mb-6">Do you want to play a game?</p>

          <div className="relative flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setStep('details')}
              className="px-6 py-2.5 rounded-full bg-[#9d174d] text-white text-sm font-semibold shadow-md hover:scale-105 transition-transform cursor-pointer"
            >
              Yes! I want to play, baby 💞
            </button>
            <button
              type="button"
              onMouseEnter={dodgeNo}
              onClick={dodgeNo}
              style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}
              className="px-5 py-2.5 rounded-full bg-white text-gray-600 text-sm border border-gray-300 shadow-sm transition-transform duration-200 cursor-pointer"
            >
              No! I don&apos;t want to play
            </button>
          </div>
          <button type="button" onClick={onBack} className="mt-10 text-xs text-gray-400 underline cursor-pointer">
            ← Back to Menu
          </button>
        </div>
      )}

      {step === 'details' && (
        <div className="flex flex-col items-center justify-center min-h-dvh w-full bg-[#f5f3f4] px-4">
          <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 shadow-xl border-2 border-dashed border-pink-300 text-center">
            <div className="text-5xl mb-2">🐱💗🐈‍⬛</div>
            <h2 className="text-2xl font-extrabold text-[#9d174d] mb-2">Game Details 💕</h2>
            <p className="text-xs text-gray-600 mb-3">
              Help the white kitty find the black kitty! 💓
              <br />
              Reach the end to get your reward!
            </p>
            <p className="text-xs font-bold text-rose-600 mb-3">Reward: A sweet kiss 😘</p>
            <p className="text-[11px] text-gray-400 mb-5">
              Use the arrow keys or buttons below to move through the maze and reach the exit.
            </p>
            <button
              type="button"
              onClick={() => setStep('play')}
              className="px-7 py-2.5 rounded-full bg-[#9d174d] text-white text-sm font-semibold shadow hover:bg-rose-800 cursor-pointer"
            >
              Start Game 💗
            </button>
          </div>
        </div>
      )}

      {(step === 'play' || step === 'dialog') && (
        <div className="flex flex-col items-center justify-center min-h-dvh w-full bg-[#581c87] px-3 py-6">
          <div className="relative bg-[#701a75] p-2 rounded-xl shadow-2xl border-2 border-pink-300">
            <div className="grid gap-0" style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}>
              {MAZE_GRID.map((row, rIdx) =>
                row.map((cell, cIdx) => {
                  const isPlayer = player.r === rIdx && player.c === cIdx;
                  const isGoal = rIdx === 12 && cIdx === 11;
                  return (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className={`w-[22px] h-[22px] sm:w-[28px] sm:h-[28px] flex items-center justify-center ${
                        cell === 1 ? 'bg-[#701a75]' : 'bg-[#fce7f3]'
                      }`}
                    >
                      {isPlayer && <MazeCatAvatar isBlack={false} />}
                      {isGoal && !isPlayer && <MazeCatAvatar isBlack={true} />}
                    </div>
                  );
                })
              )}
            </div>

            {step === 'dialog' && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/55 p-3 rounded-xl">
                <div className="w-full max-w-[270px] bg-zinc-900 border-2 border-pink-400 rounded-xl p-4 text-left text-white shadow-2xl">
                  <p className="text-xs font-bold text-pink-400 mb-1 text-center">Menangggggg</p>
                  <p className="text-xs font-mono leading-relaxed mb-3">
                    &quot;Yay! Dari awal aku memang yakin kamu pasti bisa!💕 I love youuuuu soooooo muuuuchhhhh!!!!!! 🥰&quot;
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep('reward')}
                    className="w-full py-1.5 rounded bg-rose-600 text-xs font-bold hover:bg-rose-500 cursor-pointer"
                  >
                    Lanjut 💌
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-col items-center gap-1.5">
            <button type="button" onClick={() => move(-1, 0)} className="w-11 h-11 rounded-xl bg-pink-500 text-white font-bold shadow active:scale-90 cursor-pointer">▲</button>
            <div className="flex gap-2">
              <button type="button" onClick={() => move(0, -1)} className="w-11 h-11 rounded-xl bg-pink-500 text-white font-bold shadow active:scale-90 cursor-pointer">◀</button>
              <button type="button" onClick={() => move(1, 0)} className="w-11 h-11 rounded-xl bg-pink-500 text-white font-bold shadow active:scale-90 cursor-pointer">▼</button>
              <button type="button" onClick={() => move(0, 1)} className="w-11 h-11 rounded-xl bg-pink-500 text-white font-bold shadow active:scale-90 cursor-pointer">▶</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
