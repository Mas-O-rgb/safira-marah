import React, { useState, useEffect, useRef } from 'react';

const TARGET_SCORE = 10;

export default function CatchLetterGame({ onBack }) {
  const [score, setScore] = useState(0);
  const [playerX, setPlayerX] = useState(50);
  const [envelopes, setEnvelopes] = useState([]);
  const [popups, setPopups] = useState([]);
  const [won, setWon] = useState(false);

  const areaRef = useRef(null);
  const playerXRef = useRef(50);
  const wonRef = useRef(false);

  useEffect(() => {
    playerXRef.current = playerX;
  }, [playerX]);

  useEffect(() => {
    wonRef.current = won;
  }, [won]);

  // Spawn amplop jatuh berkala
  useEffect(() => {
    if (won) return;
    const spawn = setInterval(() => {
      setEnvelopes((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: 10 + Math.random() * 80,
          y: -5,
          speed: 0.75 + Math.random() * 0.45,
        },
      ]);
    }, 1150);
    return () => clearInterval(spawn);
  }, [won]);

  // Gerakkan amplop & deteksi tangkapan
  useEffect(() => {
    if (won) return;
    const loop = setInterval(() => {
      setEnvelopes((prev) => {
        const next = [];
        for (const env of prev) {
          const nextY = env.y + env.speed;
          const caught =
            nextY >= 74 && nextY <= 89 && Math.abs(env.x - playerXRef.current) <= 13;

          if (caught) {
            const popId = Date.now() + Math.random();
            setPopups((p) => [...p, { id: popId, x: playerXRef.current }]);
            setTimeout(() => {
              setPopups((p) => p.filter((item) => item.id !== popId));
            }, 600);

            setScore((s) => {
              const updated = s + 1;
              if (updated >= TARGET_SCORE) setWon(true);
              return Math.min(updated, TARGET_SCORE);
            });
          } else if (nextY < 102) {
            next.push({ ...env, y: nextY });
          }
        }
        return next;
      });
    }, 24);
    return () => clearInterval(loop);
  }, [won]);

  // Kontrol tombol panah keyboard
  useEffect(() => {
    const onKeyDown = (e) => {
      if (wonRef.current) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setPlayerX((x) => Math.max(12, x - 8));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setPlayerX((x) => Math.min(88, x + 8));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updatePointerX = (clientX) => {
    if (!areaRef.current || won) return;
    const rect = areaRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPlayerX(Math.max(12, Math.min(88, pct)));
  };

  const handleRestart = () => {
    setScore(0);
    setEnvelopes([]);
    setPopups([]);
    setPlayerX(50);
    setWon(false);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl p-4 sm:p-5 shadow-xl border-2 border-indigo-100 select-none">
      {/* Header Skor & Progress Bar */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs sm:text-sm font-serif italic font-semibold text-gray-700">
            Terkumpul:
          </span>
          <span className="px-2.5 py-0.5 rounded-full border border-rose-300 bg-rose-50 text-rose-500 text-xs font-bold">
            {score}/{TARGET_SCORE}
          </span>
        </div>

        <div className="flex-1 h-2.5 rounded-full bg-indigo-100/80 overflow-hidden">
          <div
            style={{ width: `${(score / TARGET_SCORE) * 100}%` }}
            className="h-full bg-gradient-to-r from-rose-400 to-pink-500 rounded-full transition-all duration-300"
          />
        </div>

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="text-xs text-gray-400 hover:text-gray-600 font-semibold cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>

      {/* Arena Permainan */}
      <div
        ref={areaRef}
        onTouchMove={(e) => updatePointerX(e.touches[0].clientX)}
        onTouchStart={(e) => updatePointerX(e.touches[0].clientX)}
        onMouseMove={(e) => e.buttons === 1 && updatePointerX(e.clientX)}
        onClick={(e) => updatePointerX(e.clientX)}
        className="relative w-full h-80 sm:h-88 rounded-2xl border-2 border-dashed border-indigo-200/80 bg-gradient-to-b from-[#eef2ff] via-[#f5f3ff] to-[#fce7f3] overflow-hidden touch-none cursor-pointer"
      >
        {/* Gelombang Lantai Pink Lembut di Bawah */}
        <svg
          viewBox="0 0 400 40"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-9 text-white/75 pointer-events-none"
        >
          <path
            fill="currentColor"
            d="M0,18 Q50,5 100,18 T200,18 T300,18 T400,18 L400,40 L0,40 Z"
          />
        </svg>

        {/* Amplop Cinta Jatuh */}
        {envelopes.map((env) => (
          <div
            key={env.id}
            style={{ left: `${env.x}%`, top: `${env.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <svg viewBox="0 0 44 32" className="w-9 h-7 drop-shadow-xs">
              <rect x="2" y="2" width="40" height="28" rx="6" fill="#ffffff" stroke="#334155" strokeWidth="2.8" />
              <path d="M4 5 L22 18 L40 5" fill="none" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
              <path
                d="M22 22 C22 22 17 18.5 17 15.8 C17 14.3 18.2 13.2 19.6 13.2 C20.6 13.2 21.5 13.8 22 14.6 C22.5 13.8 23.4 13.2 24.4 13.2 C25.8 13.2 27 14.3 27 15.8 C27 18.5 22 22 22 22 Z"
                fill="#fb7185"
              />
            </svg>
          </div>
        ))}

        {/* Efek +1 Saat Tertangkap */}
        {popups.map((p) => (
          <span
            key={p.id}
            style={{ left: `${p.x - 8}%`, bottom: '25%' }}
            className="absolute text-xs font-extrabold text-rose-400 animate-bounce pointer-events-none"
          >
            +1
          </span>
        ))}

        {/* Karakter Robot Lucu Penangkap Surat */}
        <div
          style={{ left: `${playerX}%` }}
          className="absolute bottom-3 -translate-x-1/2 w-20 h-22 pointer-events-none transition-[left] duration-75"
        >
          <svg viewBox="0 0 100 105" className="w-full h-full drop-shadow-sm">
            {/* Bayangan lantai */}
            <ellipse cx="50" cy="99" rx="24" ry="4" fill="#cbd5e1" opacity="0.6" />
            {/* Antena */}
            <path d="M50 20 Q53 10 62 11" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="64" cy="11" r="3.5" fill="#e0e7ff" stroke="#64748b" strokeWidth="2" />
            {/* Kepala / Badan Bulat Putih */}
            <rect x="20" y="20" width="60" height="68" rx="24" fill="#ffffff" stroke="#475569" strokeWidth="2.8" />
            {/* Mata Tersenyum */}
            <path d="M34 45 Q38 39 42 45" fill="none" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M58 45 Q62 39 66 45" fill="none" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
            {/* Pipi Merona */}
            <ellipse cx="31" cy="51" rx="4" ry="2.2" fill="#fda4af" opacity="0.7" />
            <ellipse cx="69" cy="51" rx="4" ry="2.2" fill="#fda4af" opacity="0.7" />
            {/* Mulut Senyum */}
            <path d="M46 53 Q50 58 54 53 Z" fill="#fb7185" stroke="#475569" strokeWidth="1.8" />
            {/* Amplop / Baki Surat yang Dipegang */}
            <rect x="26" y="64" width="48" height="20" rx="6" fill="#ffe4e6" stroke="#475569" strokeWidth="2.4" />
            <path d="M28 66 L50 76 L72 66" fill="none" stroke="#fda4af" strokeWidth="2" />
            <circle cx="50" cy="74" r="2.5" fill="#fb7185" />
            {/* Tangan Kiri & Kanan */}
            <circle cx="24" cy="73" r="5" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
            <circle cx="76" cy="73" r="5" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
          </svg>
        </div>

        {/* Layar Selesai (10/10 Terkumpul) */}
        {won && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center p-5 text-center z-20">
            <span className="text-4xl mb-2 animate-bounce">💌✨</span>
            <h4 className="text-base sm:text-lg font-extrabold text-rose-600">
              Semua Surat Terkumpul!
            </h4>
            <p className="text-xs text-gray-600 mt-1 mb-4">
              10/10 surat cinta berhasil ditangkap untuk Safira 💖
            </p>
            <button
              type="button"
              onClick={handleRestart}
              className="px-5 py-2 rounded-full bg-rose-500 text-white text-xs font-bold shadow hover:bg-rose-600 active:scale-95 transition-all cursor-pointer"
            >
              Main Lagi 🔄
            </button>
          </div>
        )}
      </div>

      {/* Bar Petunjuk Bawah & Tombol Panah Kiri/Kanan */}
         <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlayerX((x) => Math.max(12, x - 11))}
            aria-label="Geser kiri"
            className="w-10 h-9 rounded-xl border border-gray-200 bg-white text-slate-700 text-xs flex items-center justify-center shadow-2xs hover:bg-gray-50 active:scale-90 transition-all cursor-pointer"
          >
            ◀
          </button>
          <button
            type="button"
            onClick={() => setPlayerX((x) => Math.min(88, x + 11))}
            aria-label="Geser kanan"
            className="w-10 h-9 rounded-xl border border-gray-200 bg-white text-slate-700 text-xs flex items-center justify-center shadow-2xs hover:bg-gray-50 active:scale-90 transition-all cursor-pointer"
          >
            ▶
          </button>
        </div>
      </div>
  );
}