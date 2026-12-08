import React, { useState, useEffect, useMemo } from 'react';

const TRUNK_PARTS = [
  { d: 'M150 295 Q148 245 150 195', len: 105, delay: '0s', w: 15 },
  { d: 'M150 200 Q149 165 150 130', len: 75, delay: '0.35s', w: 9 },
];

const BRANCHES = [
  { d: 'M149 205 Q125 175 105 140', len: 85, delay: '0.45s', w: 6.5 },
  { d: 'M151 195 Q175 165 198 132', len: 85, delay: '0.5s', w: 6.5 },
  { d: 'M149 165 Q132 135 122 102', len: 70, delay: '0.68s', w: 4.5 },
  { d: 'M151 160 Q168 132 180 100', len: 70, delay: '0.72s', w: 4.5 },
  { d: 'M128 172 Q112 162 96 155', len: 45, delay: '0.85s', w: 3 },
  { d: 'M172 165 Q188 155 204 148', len: 45, delay: '0.9s', w: 3 },
];

const HEART_PATH = 'M0 -4 C-3 -8 -8 -6 -8 -2 C-8 3 0 8 0 8 C0 8 8 3 8 -2 C8 -6 3 -8 0 -4 Z';

export default function GrowingTreeSvg({ isGrowing, isBloomed, isShifted }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isGrowing) {
      setReady(false);
      return;
    }
    const t = setTimeout(() => setReady(true), 40);
    return () => clearTimeout(t);
  }, [isGrowing]);

  // 260 daun hati: 85 daun membentuk bingkai luar hati yang tegas + 175 daun mengisi penuh bagian dalam
  const heartLeaves = useMemo(() => {
    const colors = ['#e11d48', '#f43f5e', '#ec4899', '#f472b6', '#fb7185', '#facc15', '#fda4af'];
    const total = 260;
    const borderCount = 85;

    return Array.from({ length: total }, (_, i) => {
      const isBorder = i < borderCount;
      const t = isBorder
        ? (i / borderCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.08
        : Math.random() * Math.PI * 2;
      const r = isBorder ? 0.92 + Math.random() * 0.08 : Math.pow(Math.random(), 0.52) * 0.93;

      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

      return {
        id: i,
        x: 150 + hx * 6.4 * r,
        y: 102 + hy * 6.0 * r,
        size: isBorder ? 11 + Math.random() * 5 : 13 + Math.random() * 8,
        rot: Math.floor(Math.random() * 360),
        color: colors[i % colors.length],
        delay: Math.floor(Math.random() * 1000),
      };
    });
  }, []);

  const fallingLeaves = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        startX: 90 + i * 13,
        startY: 120 + (i % 3) * 18,
        delay: `${(i * 0.7).toFixed(1)}s`,
        color: i % 2 === 0 ? '#f43f5e' : '#f472b6',
      })),
    []
  );

  return (
    <div className={`relative flex flex-col items-center transition-all duration-1000 ${isShifted ? 'scale-95 sm:scale-100' : 'scale-100'}`}>
      <svg viewBox="0 0 300 310" className="w-[270px] h-[280px] sm:w-[330px] sm:h-[340px] overflow-visible">
        <path
          d="M136 295 Q150 282 164 295 Z"
          fill="#78350f"
          style={{
            transformOrigin: '150px 295px',
            transform: ready ? 'scale(1)' : 'scale(0)',
            transition: 'transform 0.4s ease-out',
          }}
        />

        {TRUNK_PARTS.map((part, idx) => (
          <path
            key={`trunk-${idx}`}
            d={part.d}
            fill="none"
            stroke="#78350f"
            strokeWidth={part.w}
            strokeLinecap="round"
            strokeDasharray={part.len}
            strokeDashoffset={ready ? '0' : part.len}
            style={{ transition: `stroke-dashoffset 0.55s ease-out ${part.delay}` }}
          />
        ))}

        {BRANCHES.map((b, idx) => (
          <path
            key={`branch-${idx}`}
            d={b.d}
            fill="none"
            stroke="#78350f"
            strokeWidth={b.w}
            strokeLinecap="round"
            strokeDasharray={b.len}
            strokeDashoffset={ready ? '0' : b.len}
            style={{ transition: `stroke-dashoffset 0.6s ease-out ${b.delay}` }}
          />
        ))}

        {heartLeaves.map((leaf) => (
          <g
            key={leaf.id}
            style={{
              transform: `translate(${leaf.x}px, ${leaf.y}px) scale(${isBloomed ? 1 : 0}) rotate(${leaf.rot}deg)`,
              transition: `transform 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) ${leaf.delay}ms`,
            }}
          >
            <path d={HEART_PATH} fill={leaf.color} transform={`scale(${leaf.size / 14})`} />
          </g>
        ))}

        {isBloomed &&
          fallingLeaves.map((fl) => (
            <g key={`fall-${fl.id}`} transform={`translate(${fl.startX}, ${fl.startY})`}>
              <path
                d={HEART_PATH}
                fill={fl.color}
                style={{ animationDelay: fl.delay }}
                className="opacity-0 animate-leaf-fall"
              />
            </g>
          ))}
      </svg>

      <div className="w-60 sm:w-80 h-[1.5px] bg-gray-400/70 -mt-3 rounded-full" />
    </div>
  );
}
