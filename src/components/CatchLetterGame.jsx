import React, { useState, useEffect, useRef } from 'react';

const TARGET_SCORE = 10;

export default function CatchLetterGame({ onBack }) {
  const [score, setScore] = useState(0);
  const [playerX, setPlayerX] = useState(50);
  const [envelopes, setEnvelopes] = useState([]);
  const [popups, setPopups] = useState([]);
  const [status, setStatus] = useState('playing'); // 'playing' | 'won' | 'lost'

  const areaRef = useRef(null);
  const playerXRef = useRef(50);
  const statusRef = useRef('playing');
  const envelopesRef = useRef([]);
  const scoreRef = useRef(0);

  useEffect(() => {
    playerXRef.current = playerX;
  }, [playerX]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  // Spawn amplop jatuh berkala saat bermain
  useEffect(() => {
    if (status !== 'playing') return;

    const spawn = setInterval(() => {
      if (statusRef.current !== 'playing') return;
      const newEnv = {
        id: Date.now() + Math.random(),
        x: 12 + Math.random() * 76,
        y: -5,
        speed: 0.72 + Math.random() * 0.4,
      };
      envelopesRef.current = [...envelopesRef.current, newEnv];
      setEnvelopes(envelopesRef.current);
    }, 1200);

    return () => clearInterval(spawn);
  }, [status]);

  // Game loop utama: gerakkan amplop, hitung tangkapan (+1 pasti), & cek jika ada yang jatuh
  useEffect(() => {
    if (status !== 'playing') return;

    const loop = setInterval(() => {
      if (statusRef.current !== 'playing') return;

      const currentList = envelopesRef.current;
      const nextList = [];
      let caughtNow = 0;
      let missed = false;

      for (let i = 0; i < currentList.length; i += 1) {
        const env = currentList[i];
        const nextY = env.y + env.speed;
        const isTouching =
          nextY >= 74 && nextY <= 89 && Math.abs(env.x - playerXRef.current) <= 14;

        if (isTouching) {
          caughtNow += 1;
        } else if (nextY >= 96) {
          missed = true;
        } else {
          nextList.push({ ...env, y: nextY });
        }
      }

      if (missed) {
        envelopesRef.current = [];
        setEnvelopes([]);
        statusRef.current = 'lost';
        setStatus('lost');
        return;
      }

      envelopesRef.current = nextList;
      setEnvelopes(nextList);

      if (caughtNow > 0) {
        const popId = Date.now() + Math.random();
        const popX = playerXRef.current;
        setPopups((prev) => [...prev, { id: popId, x: popX }]);
        setTimeout(() => {
          setPopups((prev) => prev.filter((item) => item.id !== popId));
        }, 600);

        const nextScore = Math.min(scoreRef.current + caughtNow, TARGET_SCORE);
        scoreRef.current = nextScore;
        setScore(nextScore);

        if (nextScore >= TARGET_SCORE) {
          envelopesRef.current = [];
          setEnvelopes([]);
          statusRef.current = 'won';
          setStatus('won');
        }
      }
    }, 24);

    return () => clearInterval(loop);
  }, [status]);

  // Kontrol tombol panah keyboard
  useEffect(() => {
    const onKeyDown = (e) => {
      if (statusRef.current !== 'playing') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setPlayerX((x) => Math.max(12, x - 9));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setPlayerX((x) => Math.min(88, x + 9));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updatePointerX = (clientX) => {
    if (!areaRef.current || statusRef.current !== 'playing') return;
    const rect = areaRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPlayerX(Math.max(12, Math.min(88, pct)));
  };

  const handleRestart = () => {
    envelopesRef.current = [];
    scoreRef.current = 0;
    statusRef.current = 'playing';
    setScore(0);
    setEnvelopes([]);
    setPopups([]);
    setPlayerX(50);
    setStatus('playing');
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
        onTouchMove={(e) => e.touches[0] && updatePointerX(e.touches[0].clientX)}
        onTouchStart={(e) => e.touches[0] && updatePointerX(e.touches[0].clientX)}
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
            <ellipse cx="50" cy="99" rx="24" ry="4" fill="#cbd5e1" opacity="0.6" />
            <path d="M50 20 Q53 10 62 11" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="64" cy="11" r="3.5" fill="#e0e7ff" stroke="#64748b" strokeWidth="2" />
            <rect x="20" y="20" width="60" height="68" rx="24" fill="#ffffff" stroke="#475569" strokeWidth="2.8" />
            <path d="M34 45 Q38 39 42 45" fill="none" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M58 45 Q62 39 66 45" fill="none" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx="31" cy="51" rx="4" ry="2.2" fill="#fda4af" opacity="0.7" />
            <ellipse cx="69" cy="51" rx="4" ry="2.2" fill="#fda4af" opacity="0.7" />
            <path d="M46 53 Q50 58 54 53 Z" fill="#fb7185" stroke="#475569" strokeWidth="1.8" />
            <rect x="26" y="64" width="48" height="20" rx="6" fill="#ffe4e6" stroke="#475569" strokeWidth="2.4" />
            <path d="M28 66 L50 76 L72 66" fill="none" stroke="#fda4af" strokeWidth="2" />
            <circle cx="50" cy="74" r="2.5" fill="#fb7185" />
            <circle cx="24" cy="73" r="5" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
            <circle cx="76" cy="73" r="5" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
          </svg>
        </div>

                {/* Layar Gagal jika ada surat yang jatuh sebelum 10/10 */}
        {status === 'lost' && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center p-5 text-center z-20">
            <span className="text-4xl mb-2">🥺💔</span>
            <h4 className="text-base sm:text-lg font-extrabold text-rose-600">
              Yah, Ada Surat yang Jatuh!
            </h4>
            <p className="text-xs text-gray-600 mt-1 mb-4">
              Baru terkumpul <span className="font-bold text-rose-500">{score}/{TARGET_SCORE}</span>. Yuk ulang dari awal sampai 10/10!
            </p>
            <button
              type="button"
              onClick={handleRestart}
              className="px-5 py-2 rounded-full bg-rose-500 text-white text-xs font-bold shadow hover:bg-rose-600 active:scale-95 transition-all cursor-pointer"
            >
              Ulang dari Awal 🔄
            </button>
          </div>
        )}

        {/* Layar Menang jika 10/10 Terkumpul */}
        {status === 'won' && (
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

      {/* Tombol Arah di Tengah Bawah */}
      <div className="mt-3.5 flex flex-col items-center gap-2">
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => status === 'playing' && setPlayerX((x) => Math.max(12, x - 12))}
            aria-label="Geser kiri"
            className="w-12 h-10 rounded-xl border border-gray-200 bg-white text-slate-700 text-sm flex items-center justify-center shadow-xs hover:bg-rose-50 hover:border-rose-200 active:scale-90 transition-all cursor-pointer"
          >
            ◀
          </button>
          <button
            type="button"
            onClick={() => status === 'playing' && setPlayerX((x) => Math.min(88, x + 12))}
            aria-label="Geser kanan"
            className="w-12 h-10 rounded-xl border border-gray-200 bg-white text-slate-700 text-sm flex items-center justify-center shadow-xs hover:bg-rose-50 hover:border-rose-200 active:scale-90 transition-all cursor-pointer"
          >
            ▶
          </button>
        </div>

        <p className="text-[11px] text-gray-400">
          💡 Geser layar / sentuh / tombol panah
        </p>
      </div>
    </div>
  );
}
