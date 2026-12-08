import React, { useState, useEffect } from 'react';
import MazeGames from './MazeGames';

const SYMBOLS = ['🧸', '🌹', '🍫', '💍', '🧸', '🌹', '🍫', '💍'];

function CatchHeartsGame({ onBack }) {
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const spawner = setInterval(() => {
      setHearts((prev) => [
        ...prev.slice(-12),
        { id: Date.now() + Math.random(), left: 10 + Math.random() * 80, emoji: Math.random() > 0.2 ? '💖' : '💌' },
      ]);
    }, 650);
    return () => clearInterval(spawner);
  }, []);

  const catchHeart = (id) => {
    setScore((s) => s + 1);
    setHearts((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <div className="relative flex flex-col items-center justify-between min-h-dvh w-full bg-gradient-to-b from-pink-100 to-rose-200 overflow-hidden p-5 select-none">
      <div className="w-full flex justify-between items-center z-20">
        <button type="button" onClick={onBack} className="text-xs bg-white/80 px-3 py-1.5 rounded-full shadow text-gray-600 cursor-pointer">
          ← Menu
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-600 text-white text-xs font-bold shadow">
          Love Collected: {score} / 15
        </span>
      </div>

      {score >= 15 ? (
        <div className="my-auto bg-white/95 rounded-3xl p-6 text-center shadow-xl max-w-xs z-20">
          <div className="text-5xl mb-2">🥰💐</div>
          <h3 className="text-xl font-bold text-rose-700 mb-1">You Caught My Heart!</h3>
          <p className="text-xs text-gray-600 mb-4">100% of my love belongs to you now.</p>
          <button type="button" onClick={() => setScore(0)} className="px-5 py-2 rounded-full bg-rose-600 text-white text-xs font-semibold cursor-pointer">
            Play Again
          </button>
        </div>
      ) : (
        <p className="text-xs italic text-rose-700/70 font-serif my-auto">Tap the floating hearts!</p>
      )}

      {hearts.map((h) => (
        <button
          key={h.id}
          type="button"
          onClick={() => catchHeart(h.id)}
          style={{ left: `${h.left}%` }}
          className="absolute bottom-16 text-4xl animate-bounce cursor-pointer active:scale-125 transition-transform"
        >
          {h.emoji}
        </button>
      ))}
    </div>
  );
}

function MemoryMatchGame({ onBack }) {
  const [cards] = useState(() => [...SYMBOLS].sort(() => Math.random() - 0.5));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  const handleFlip = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(idx)) return;
    const next = [...flipped, idx];
    setFlipped(next);

    if (next.length === 2) {
      if (cards[next[0]] === cards[next[1]]) {
        setMatched((m) => [...m, next[0], next[1]]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 700);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh w-full bg-[#fff5f7] p-5 select-none">
      <button type="button" onClick={onBack} className="self-start mb-6 text-xs bg-white px-3 py-1.5 rounded-full shadow text-gray-600 cursor-pointer">
        ← Menu
      </button>
      <h2 className="text-xl font-serif font-bold text-rose-700 mb-1">Match Our Memories</h2>
      <p className="text-xs text-gray-500 mb-6">Find all 4 matching pairs</p>

      <div className="grid grid-cols-4 gap-3 max-w-[300px]">
        {cards.map((sym, idx) => {
          const isOpen = flipped.includes(idx) || matched.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleFlip(idx)}
              className={`w-16 h-20 rounded-xl text-2xl flex items-center justify-center shadow-md transition-all cursor-pointer ${
                isOpen ? 'bg-white border-2 border-rose-300' : 'bg-rose-400 text-white'
              }`}
            >
              {isOpen ? sym : '💗'}
            </button>
          );
        })}
      </div>

      {matched.length === cards.length && (
        <p className="mt-6 text-sm font-bold text-rose-600 animate-bounce">
          Yay! We are a perfect match! 💑
        </p>
      )}
    </div>
  );
}

export default function MiniGamesHub({ onBackToTree }) {
  const [selected, setSelected] = useState(null);

  if (selected === 'maze') return <MazeGames onBack={() => setSelected(null)} />;
  if (selected === 'catch') return <CatchHeartsGame onBack={() => setSelected(null)} />;
  if (selected === 'memory') return <MemoryMatchGame onBack={() => setSelected(null)} />;

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh w-full bg-gradient-to-b from-[#fff5f7] to-[#fce7f3] px-5 py-10 select-none">
      <p className="text-xs italic text-rose-400 font-serif mb-1">for my favorite person</p>
      <h1 className="text-2xl sm:text-3xl font-serif font-bold text-rose-800 mb-2">Mini Games 🎮</h1>
      <p className="text-xs text-gray-500 mb-7 text-center">Pick a cute game to unlock a little surprise</p>

      <div className="w-full max-w-sm flex flex-col gap-3.5">
        <button
          type="button"
          onClick={() => setSelected('maze')}
          className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-md border border-pink-100 hover:scale-102 transition-transform text-left cursor-pointer"
        >
          <span className="text-3xl">🧩</span>
          <div>
            <h3 className="text-sm font-bold text-gray-800">1. Find Me in the Maze</h3>
            <p className="text-xs text-gray-500">Reach the exit for a starry night reward</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelected('catch')}
          className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-md border border-pink-100 hover:scale-102 transition-transform text-left cursor-pointer"
        >
          <span className="text-3xl">💖</span>
          <div>
            <h3 className="text-sm font-bold text-gray-800">2. Catch My Love</h3>
            <p className="text-xs text-gray-500">Tap 15 floating hearts before they fly away</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelected('memory')}
          className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-md border border-pink-100 hover:scale-102 transition-transform text-left cursor-pointer"
        >
          <span className="text-3xl">🃏</span>
          <div>
            <h3 className="text-sm font-bold text-gray-800">3. Memory Match</h3>
            <p className="text-xs text-gray-500">Pair up the cute romantic cards</p>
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
