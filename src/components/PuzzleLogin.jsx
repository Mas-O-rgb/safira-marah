import React, { useState } from 'react';

const PIECES = [
  { id: 'tl', path: 'M0 0 H100 V35 C115 35 115 65 100 65 V100 H65 C65 85 35 85 35 100 H0 Z', pos: { x: -88, y: -48 }, rot: -12 },
  { id: 'tr', path: 'M100 0 H200 V100 H165 C165 115 135 115 135 100 H100 V65 C115 65 115 35 100 35 Z', pos: { x: 88, y: -42 }, rot: 14 },
  { id: 'bl', path: 'M0 100 H35 C35 85 65 85 65 100 H100 V135 C85 135 85 165 100 165 V200 H0 Z', pos: { x: -85, y: 55 }, rot: 10 },
  { id: 'br', path: 'M100 100 H135 C135 115 165 115 165 100 H200 V200 H100 V165 C85 165 85 135 100 135 Z', pos: { x: 88, y: 50 }, rot: -10 },
];

const HEART_D = 'M100 45 C100 15 55 5 30 30 C5 55 15 95 100 175 C185 95 195 55 170 30 C145 5 100 15 100 45 Z';

export default function PuzzleLogin({ onComplete }) {
  const [pos, setPos] = useState(() => Object.fromEntries(PIECES.map((p) => [p.id, p.pos])));
  const [locked, setLocked] = useState({});
  const [drag, setDrag] = useState(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [done, setDone] = useState(false);

  const triggerCelebration = () => {
    setDone(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 650);
  };

  const onDown = (e, id) => {
    e.stopPropagation();
    if (locked[id] || done) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag(id);
    setOffset({ x: e.clientX - pos[id].x, y: e.clientY - pos[id].y });
  };

  const onMove = (e) => {
    if (!drag) return;
    setPos((p) => ({ ...p, [drag]: { x: e.clientX - offset.x, y: e.clientY - offset.y } }));
  };

  const onUp = () => {
    if (!drag) return;
    if (Math.hypot(pos[drag].x, pos[drag].y) < 44) {
      setPos((p) => ({ ...p, [drag]: { x: 0, y: 0 } }));
      const nextLocked = { ...locked, [drag]: true };
      setLocked(nextLocked);
      if (Object.keys(nextLocked).length === 4) triggerCelebration();
    }
    setDrag(null);
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className="relative flex flex-col items-center justify-between h-dvh w-full bg-[#faf7f5] overflow-hidden overscroll-none select-none touch-none py-14 px-4"
    >
      <div className={`text-center z-10 transition-opacity duration-500 ${done ? 'opacity-0' : 'opacity-100'}`}>
        <p className="text-xs italic text-rose-400 font-serif mb-1">CilukBaaaaa</p>
        <h1
  style={{ color: '#9f1239' }}
  className="text-2xl sm:text-3xl font-serif font-bold text-[#9f1239] mt-1"
>
  Buat Princess Safiraaa
</h1>

        <p className="text-sm italic text-gray-500 mt-1.5 font-serif">Pasang dulu kepingan puzzle-nya</p>
      </div>

      <div className="relative w-[176px] h-[176px] sm:w-[200px] sm:h-[200px] flex items-center justify-center my-auto">
        <svg viewBox="0 0 200 200" className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300 ${done ? 'opacity-0' : 'opacity-100'}`}>
          {PIECES.map((p) => (
            <path key={p.id} d={p.path} fill="rgba(255,255,255,0.65)" stroke="#d1d5db" strokeWidth="1.5" strokeDasharray="4 4" />
          ))}
        </svg>

        {PIECES.map((p) => {
          const isLock = locked[p.id];
          const isDrag = drag === p.id;
          return (
            <div
              key={p.id}
              style={{
                transform: `translate(${pos[p.id].x}px, ${pos[p.id].y}px) rotate(${isLock || isDrag ? 0 : p.rot}deg) scale(${isDrag ? 1.08 : 1})`,
                zIndex: isDrag ? 30 : isLock ? 10 : 20,
                transition: isDrag ? 'none' : 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              className={`absolute inset-0 pointer-events-none will-change-transform ${done ? 'opacity-0 transition-opacity duration-200' : 'opacity-100'}`}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible pointer-events-none drop-shadow-md">
                <defs>
                  <clipPath id={`c-${p.id}`}><path d={p.path} /></clipPath>
                </defs>
                <path
                  d={p.path}
                  fill="#ffffff"
                  stroke="#f3f4f6"
                  strokeWidth="1"
                  onPointerDown={(e) => onDown(e, p.id)}
                  className={isLock ? 'pointer-events-none' : 'pointer-events-auto cursor-grab active:cursor-grabbing'}
                />
                <g clipPath={`url(#c-${p.id})`} className="pointer-events-none">
                  <path d={HEART_D} fill="#dc2626" />
                </g>
              </svg>
            </div>
          );
        })}

        {done && (
          <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
            <div className="absolute w-40 h-40 rounded-full bg-rose-400/40 animate-ping" />
            <svg viewBox="0 0 200 200" className="w-full h-full scale-105">
              <path d={HEART_D} fill="#dc2626" />
            </svg>
          </div>
        )}
      </div>

      <p className={`text-xs text-gray-400 italic font-serif tracking-wide z-10 transition-opacity duration-500 ${done ? 'opacity-0' : 'opacity-100'}`}>
        drag each piece into place
      </p>
    </div>
  );
}