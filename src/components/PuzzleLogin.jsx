import React, { useState, useMemo } from 'react';

const PIECES = [
  { id: 'tl', path: 'M0 0 H100 V35 C115 35 115 65 100 65 V100 H65 C65 85 35 85 35 100 H0 Z', pos: { x: -88, y: -48 }, rot: -12 },
  { id: 'tr', path: 'M100 0 H200 V100 H165 C165 115 135 115 135 100 H100 V65 C115 65 115 35 100 35 Z', pos: { x: 88, y: -42 }, rot: 14 },
  { id: 'bl', path: 'M0 100 H35 C35 85 65 85 65 100 H100 V135 C85 135 85 165 100 165 V200 H0 Z', pos: { x: -85, y: 55 }, rot: 10 },
  { id: 'br', path: 'M100 100 H135 C135 115 165 115 165 100 H200 V200 H100 V165 C85 165 85 135 100 135 Z', pos: { x: 88, y: 50 }, rot: -10 },
];

const HEART_D = 'M100 45 C100 15 55 5 30 30 C5 55 15 95 100 175 C185 95 195 55 170 30 C145 5 100 15 100 45 Z';

function BouquetFlower({ type, colors }) {
  if (type === 'rose') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="44" fill={colors[0]} />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} d="M50 50 C20 20 80 20 50 50 Z" fill={colors[1]} transform={`rotate(${a} 50 50) scale(1.4) translate(-14 -14)`} />
        ))}
        {[30, 90, 150, 210, 270, 330].map((a) => (
          <circle key={a} cx="50" cy="34" r="16" fill={colors[2]} transform={`rotate(${a} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="12" fill={colors[1]} />
      </svg>
    );
  }
  if (type === 'sunflower') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <ellipse key={a} cx="50" cy="20" rx="8" ry="22" fill={colors[0]} transform={`rotate(${a} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="18" fill={colors[1]} />
        <circle cx="50" cy="50" r="12" fill={colors[2]} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse key={a} cx="50" cy="22" rx="11" ry="24" fill={colors[0]} transform={`rotate(${a} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="13" fill={colors[1]} />
    </svg>
  );
}

export default function PuzzleLogin({ onComplete }) {
  const [pos, setPos] = useState(() => Object.fromEntries(PIECES.map((p) => [p.id, p.pos])));
  const [locked, setLocked] = useState({});
  const [drag, setDrag] = useState(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [done, setDone] = useState(false);
  const [phase, setPhase] = useState(0);

  const flowers = useMemo(() => {
    const styles = [
      { type: 'rose', colors: ['#f9a8d4', '#f472b6', '#fbcfe8'] },
      { type: 'rose', colors: ['#fed7aa', '#fdba74', '#ffedd5'] },
      { type: 'daisy', colors: ['#ffffff', '#fde047', '#fef08a'] },
      { type: 'daisy', colors: ['#ddd6fe', '#a78bfa', '#ede9fe'] },
      { type: 'sunflower', colors: ['#fde047', '#92400e', '#78350f'] },
    ];

    const screenW = typeof window !== 'undefined' ? window.innerWidth : 390;
    const screenH = typeof window !== 'undefined' ? window.innerHeight : 844;
    const cols = 6;
    const rows = 8;

    return Array.from({ length: cols * rows }, (_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const normX = (col / (cols - 1) - 0.5) * 1.15 + (Math.random() - 0.5) * 0.15;
      const normY = (row / (rows - 1) - 0.5) * 1.15 + (Math.random() - 0.5) * 0.15;

      const x = normX * screenW;
      const y = normY * screenH;
      const dist = Math.hypot(normX, normY);
      const style = styles[i % styles.length];

      return {
        id: i,
        x,
        y,
        sc: 1.05 + Math.random() * 0.65,
        rot: Math.floor(Math.random() * 360),
        delay: Math.floor(dist * 380 + Math.random() * 120),
        sz: 95 + Math.floor(Math.random() * 45),
        ...style,
      };
    });
  }, []);

  const triggerCelebration = () => {
    setDone(true);
    setTimeout(() => setPhase(1), 550);
    setTimeout(() => setPhase(2), 2400);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 3100);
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
        <p className="text-xs italic text-rose-400 font-serif mb-1">a little surprise</p>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#c81e2b]">For My Favorite Person</h1>
        <p className="text-sm italic text-gray-500 mt-1.5 font-serif">put us back together</p>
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
                {/* Area sentuh hanya aktif tepat di atas bentuk kepingan puzzle */}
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
          <div className={`absolute inset-0 z-30 flex items-center justify-center pointer-events-none transition-opacity duration-500 ${phase > 0 ? 'opacity-0' : 'opacity-100'}`}>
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

      {done && (
        <div
          className={`fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
            phase === 1 ? 'opacity-100 bg-[#fdf2f8]/85' : 'opacity-0'
          }`}
        >
          <div className="relative">
            {flowers.map((f) => {
              const active = phase >= 1;
              return (
                <div
                  key={f.id}
                  style={{
                    width: f.sz,
                    height: f.sz,
                    marginLeft: -f.sz / 2,
                    marginTop: -f.sz / 2,
                    transform: active
                      ? `translate(${f.x}px, ${f.y}px) scale(${f.sc}) rotate(${f.rot}deg)`
                      : 'translate(0px, 0px) scale(0) rotate(0deg)',
                    transition: `transform 1.15s cubic-bezier(0.22, 1, 0.36, 1) ${f.delay}ms`,
                  }}
                  className="absolute top-0 left-0 will-change-transform"
                >
                  <BouquetFlower type={f.type} colors={f.colors} />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
