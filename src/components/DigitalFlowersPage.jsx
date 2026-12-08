import React, { useState, useEffect, useMemo } from 'react';

const FLOWER_PALETTES = [
  { outer: '#f8d5c4', mid: '#fbe7dc', inner: '#e5a98c', type: 'rose' },
  { outer: '#f4c2cd', mid: '#fae0e6', inner: '#d98a9c', type: 'rose' },
  { outer: '#cfc4eb', mid: '#e6e0f7', inner: '#9b89c9', type: 'daisy' },
  { outer: '#f5d77f', mid: '#faeaad', inner: '#7a5436', type: 'sunflower' },
  { outer: '#f7f3eb', mid: '#ffffff', inner: '#e8c468', type: 'daisy' },
];

function WatercolorFlower({ palette, size }) {
  if (palette.type === 'rose') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" className="drop-shadow-[0_6px_12px_rgba(120,90,80,0.16)]">
        <defs>
          <radialGradient id={`g-${palette.outer}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={palette.inner} />
            <stop offset="55%" stopColor={palette.outer} />
            <stop offset="100%" stopColor={palette.mid} />
          </radialGradient>
        </defs>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="60"
            cy="32"
            rx="26"
            ry="22"
            fill={`url(#g-${palette.outer})`}
            opacity="0.92"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}
        {[20, 80, 140, 200, 260, 320].map((deg) => (
          <ellipse
            key={deg}
            cx="60"
            cy="42"
            rx="18"
            ry="15"
            fill={palette.mid}
            opacity="0.9"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="13" fill={palette.inner} opacity="0.85" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className="drop-shadow-[0_5px_10px_rgba(100,90,80,0.14)]">
      {Array.from({ length: 12 }, (_, idx) => (
        <ellipse
          key={idx}
          cx="60"
          cy="26"
          rx="11"
          ry="26"
          fill={idx % 2 === 0 ? palette.outer : palette.mid}
          opacity="0.95"
          transform={`rotate(${idx * 30} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="16" fill={palette.inner} />
      <circle cx="56" cy="56" r="5" fill="#ffffff" opacity="0.25" />
    </svg>
  );
}

export default function DigitalFlowersPage({ onComplete }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const flowers = useMemo(() => {
    const items = [];
    const total = 95;
    for (let i = 0; i < total; i++) {
      const progress = i / total;
      const angle = i * 2.39996;
      const radius = Math.sqrt(progress) * 62;
      items.push({
        id: i,
        x: 50 + Math.cos(angle) * radius * 1.15,
        y: 50 + Math.sin(angle) * radius * 1.15,
        size: 82 + (i % 5) * 18,
        rotate: (i * 37) % 360,
        palette: FLOWER_PALETTES[i % FLOWER_PALETTES.length],
      });
    }
    return items;
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= flowers.length) {
          clearInterval(timer);
          setTimeout(() => setIsFadingOut(true), 1200);
          setTimeout(() => onComplete(), 1950);
          return prev;
        }
        return prev + 4;
      });
    }, 55);

    return () => clearInterval(timer);
  }, [flowers.length, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 w-full h-dvh bg-[#faf7f2] overflow-hidden select-none transition-opacity duration-700 ${
        isFadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {flowers.slice(0, visibleCount).map((f) => (
        <div
          key={f.id}
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            transform: `translate(-50%, -50%) rotate(${f.rotate}deg)`,
          }}
          className="absolute animate-[scaleIn_0.45s_ease-out_forwards]"
        >
          <WatercolorFlower palette={f.palette} size={f.size} />
        </div>
      ))}
    </div>
  );
}
