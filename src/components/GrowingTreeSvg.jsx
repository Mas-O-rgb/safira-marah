import React, { useState, useEffect, useMemo } from 'react';

const LEAF_PALETTE = [
  '#fb7185', // rose-400
  '#f43f5e', // rose-500
  '#fda4af', // rose-300
  '#f472b6', // pink-400
  '#fbcfe8', // pink-200
  '#fde047', // yellow-300
  '#e11d48', // rose-600
];

export default function GrowingTreeSvg({ isGrowing, isBloomed, isShifted }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!isGrowing) {
      setMounted(false);
      return;
    }
    const raf = requestAnimationFrame(() => {
      setTimeout(() => setMounted(true), 40);
    });
    return () => cancelAnimationFrame(raf);
  }, [isGrowing]);

  const activeGrow = isGrowing && mounted;

  const heartLeaves = useMemo(() => {
    const items = [];
    const total = 160;
    for (let i = 0; i < total; i++) {
      const t = (i / total) * Math.PI * 2;
      const layer = 0.25 + ((i * 7) % 10) / 12.5;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      const cx = 180 + hx * 6.4 * layer + ((i * 13) % 9 - 4);
      const cy = 132 + hy * 6.0 * layer + ((i * 17) % 9 - 4);
      items.push({
        id: i,
        cx,
        cy,
        scale: 0.42 + (i % 4) * 0.13,
        rotate: ((i * 47) % 70) - 35,
        color: LEAF_PALETTE[i % LEAF_PALETTE.length],
        delay: `${(i % 24) * 35}ms`,
      });
    }
    return items;
  }, []);

  // Kelopak hati yang berguguran perlahan dari kanopi pohon ke rerumputan
  const fallingPetals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        startX: 105 + ((i * 37) % 150),
        startY: 135 + ((i * 19) % 45),
        driftX: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
        fallDistance: 130 + (i % 3) * 18,
        scale: 0.34 + (i % 3) * 0.1,
        duration: `${3.8 + (i % 5) * 0.7}s`,
        delay: `${(i * 0.45).toFixed(2)}s`,
        color: LEAF_PALETTE[i % LEAF_PALETTE.length],
      })),
    []
  );

  const grassBlades = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => {
        const x = 32 + i * 8.4;
        const distFromCenter = Math.abs(x - 180) / 155;
        const baseY = 306 + distFromCenter * distFromCenter * 14;
        const h = 10 + (i % 4) * 4;
        const lean = (i % 2 === 0 ? 1 : -1) * (3 + (i % 3) * 2);
        return {
          id: i,
          x,
          baseY,
          h,
          lean,
          delay: `${350 + (i % 12) * 45}ms`,
          color: i % 3 === 0 ? '#4ade80' : i % 3 === 1 ? '#22c55e' : '#16a34a',
        };
      }),
    []
  );

  const groundFlowers = useMemo(
    () => [
      { x: 64, y: 312, color: '#ffffff', center: '#facc15', delay: '650ms' },
      { x: 96, y: 306, color: '#fda4af', center: '#fff1f2', delay: '750ms' },
      { x: 128, y: 303, color: '#fde047', center: '#d97706', delay: '850ms' },
      { x: 232, y: 303, color: '#fbcfe8', center: '#e11d48', delay: '700ms' },
      { x: 264, y: 307, color: '#ffffff', center: '#facc15', delay: '800ms' },
      { x: 294, y: 313, color: '#f9a8d4', center: '#fef08a', delay: '900ms' },
    ],
    []
  );

  return (
    <div
      className={`relative flex items-center justify-center transition-all duration-1000 ${
        isShifted ? 'scale-95 sm:scale-100' : 'scale-100'
      }`}
    >
      <style>{`
        @keyframes treePetalFall {
          0% {
            opacity: 0;
            transform: translate(0px, 0px) rotate(0deg) scale(var(--s));
          }
          15% {
            opacity: 0.95;
          }
          55% {
            transform: translate(calc(var(--dx) * 0.6), calc(var(--dy) * 0.55)) rotate(160deg) scale(var(--s));
          }
          85% {
            opacity: 0.85;
          }
          100% {
            opacity: 0;
            transform: translate(var(--dx), var(--dy)) rotate(320deg) scale(var(--s));
          }
        }
      `}</style>

      <svg
        viewBox="0 0 360 350"
        className="w-[300px] h-[295px] sm:w-[360px] sm:h-[350px] overflow-visible select-none"
      >
        <defs>
          <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5c3419" />
            <stop offset="45%" stopColor="#854d27" />
            <stop offset="100%" stopColor="#4a2810" />
          </linearGradient>

          <linearGradient id="hillBackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#4ade80" />
          </linearGradient>

          <linearGradient id="hillFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="55%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          <radialGradient id="canopyGlow" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#fda4af" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fda4af" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Cahaya Hangat Belakang Pohon */}
        <circle
          cx="180"
          cy="135"
          r="125"
          fill="url(#canopyGlow)"
          style={{
            opacity: isBloomed ? 1 : 0,
            transition: 'opacity 1s ease',
          }}
        />

        {/* Bukit Rumput Lapisan Belakang */}
        <path
          d="M 22 325 Q 110 286 180 296 Q 250 286 338 325 Q 250 338 180 338 Q 110 338 22 325 Z"
          fill="url(#hillBackGrad)"
          style={{
            transformOrigin: '180px 325px',
            transform: activeGrow ? 'scaleX(1) scaleY(1)' : 'scaleX(0.1) scaleY(0)',
            opacity: activeGrow ? 0.9 : 0,
            transition: 'transform 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) 120ms, opacity 0.4s ease 120ms',
          }}
        />

        {/* Batang Pohon & Cabang */}
        <g
          style={{
            transformOrigin: '180px 308px',
            transform: activeGrow ? 'scaleY(1)' : 'scaleY(0)',
            transition: 'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1) 180ms',
          }}
        >
          <path
            d="M 164 310 Q 172 265 173 215 L 171 160 L 189 160 L 187 215 Q 188 265 196 310 Z"
            fill="url(#trunkGrad)"
          />
          <path
            d="M 178 298 Q 177 255 179 210 M 183 302 Q 183 268 182 230"
            stroke="#3e200c"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.45"
          />
          <path
            d="M 175 215 Q 145 182 118 152 L 125 147 Q 152 174 178 198 Z"
            fill="url(#trunkGrad)"
          />
          <path
            d="M 185 208 Q 215 176 242 148 L 235 143 Q 208 168 182 192 Z"
            fill="url(#trunkGrad)"
          />
          <path
            d="M 178 182 Q 168 152 162 132 L 169 130 Q 176 150 183 176 Z"
            fill="url(#trunkGrad)"
          />
          <path
            d="M 182 180 Q 194 150 202 130 L 195 128 Q 187 148 179 174 Z"
            fill="url(#trunkGrad)"
          />
        </g>

        {/* Gundukan Rumput Utama di Depan Akar */}
        <path
          d="M 16 326 Q 180 282 344 326 Q 275 344 180 344 Q 85 344 16 326 Z"
          fill="url(#hillFrontGrad)"
          style={{
            transformOrigin: '180px 326px',
            transform: activeGrow ? 'scaleX(1) scaleY(1)' : 'scaleX(0.05) scaleY(0)',
            opacity: activeGrow ? 1 : 0,
            transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.35s ease',
          }}
        />

        {/* Bayangan Lembut di Bawah Batang */}
        <ellipse
          cx="180"
          cy="310"
          rx="32"
          ry="5.5"
          fill="#14532d"
          style={{
            opacity: activeGrow ? 0.32 : 0,
            transition: 'opacity 0.7s ease 250ms',
          }}
        />

        {/* Helai-Helai Rumput & Bunga Liar */}
        <g>
          {grassBlades.map((g) => (
            <path
              key={g.id}
              d={`M ${g.x} ${g.baseY} Q ${g.x + g.lean * 0.5} ${g.baseY - g.h * 0.6} ${g.x + g.lean} ${g.baseY - g.h}`}
              stroke={g.color}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              style={{
                transformOrigin: `${g.x}px ${g.baseY}px`,
                transform: activeGrow ? 'scaleY(1)' : 'scaleY(0)',
                opacity: activeGrow ? 1 : 0,
                transition: `transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${g.delay}, opacity 0.3s ease ${g.delay}`,
              }}
            />
          ))}

          {groundFlowers.map((fl, idx) => (
            <g
              key={idx}
              style={{
                transformOrigin: `${fl.x}px ${fl.y}px`,
                transform: activeGrow ? `translate(${fl.x}px, ${fl.y}px) scale(1)` : `translate(${fl.x}px, ${fl.y}px) scale(0)`,
                opacity: activeGrow ? 1 : 0,
                transition: `transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${fl.delay}, opacity 0.3s ease ${fl.delay}`,
              }}
            >
              {[0, 72, 144, 216, 288].map((deg) => (
                <circle
                  key={deg}
                  cx="0"
                  cy="-3.2"
                  r="2.2"
                  fill={fl.color}
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="1.8" fill={fl.center} />
            </g>
          ))}
        </g>

                {/* Kanopi Daun Berbentuk Hati yang Mekar */}
        <g>
          {heartLeaves.map((leaf) => (
            <g
              key={leaf.id}
              style={{
                transform: isBloomed
                  ? `translate(${leaf.cx}px, ${leaf.cy}px) rotate(${leaf.rotate}deg) scale(${leaf.scale})`
                  : `translate(180px, 165px) rotate(0deg) scale(0)`,
                opacity: isBloomed ? 0.95 : 0,
                transition: `transform 0.85s cubic-bezier(0.34, 1.56, 0.64, 1) ${leaf.delay}, opacity 0.5s ease ${leaf.delay}`,
              }}
            >
              <path
                d="M 0 8 C 0 8 -14 -2 -14 -10 C -14 -16 -9 -20 -4 -20 C -1 -20 0 -17 0 -17 C 0 -17 1 -20 4 -20 C 9 -20 14 -16 14 -10 C 14 -2 0 8 0 8 Z"
                fill={leaf.color}
              />
            </g>
          ))}
        </g>

        {/* Kelopak Hati Berguguran Perlahan dari Kanopi Pohon */}
        {isBloomed && (
          <g>
            {fallingPetals.map((p) => (
              <g key={p.id} transform={`translate(${p.startX}, ${p.startY})`}>
                <path
                  d="M 0 8 C 0 8 -14 -2 -14 -10 C -14 -16 -9 -20 -4 -20 C -1 -20 0 -17 0 -17 C 0 -17 1 -20 4 -20 C 9 -20 14 -16 14 -10 C 14 -2 0 8 0 8 Z"
                  fill={p.color}
                  style={{
                    '--dx': `${p.driftX}px`,
                    '--dy': `${p.fallDistance}px`,
                    '--s': p.scale,
                    animation: `treePetalFall ${p.duration} ease-in-out ${p.delay} infinite`,
                    opacity: 0,
                  }}
                />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
