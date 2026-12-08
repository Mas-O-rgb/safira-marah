import React, { useState, useEffect, useMemo } from 'react';

function PixelCloud({ className, palette }) {
  return (
    <svg viewBox="0 0 64 24" shapeRendering="crispEdges" className={className}>
      {/* Lapisan Bayangan Bawah */}
      <path d="M4 16h56v4H4z M8 14h48v2H8z" fill={palette[2]} />
      {/* Lapisan Tengah */}
      <path d="M10 10h44v4H10z M6 12h52v2H6z M16 6h14v4H16z M34 8h14v2H34z" fill={palette[1]} />
      {/* Highlight Atas */}
      <path d="M18 4h10v2H18z M14 6h4v2h-4z M36 6h10v2H36z M10 10h6v2h-6z" fill={palette[0]} />
    </svg>
  );
}

function PixelCat({ color, isBlack, x, y }) {
  const eyeColor = isBlack ? '#fde047' : '#38bdf8';
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Ekor Pixel Bergoyang */}
      <g className={isBlack ? 'animate-tail-left' : 'animate-tail-right'}>
        {isBlack ? (
          <path d="M2 22h2v6H2z M0 16h2v6H0z M2 14h2v2H2z" fill={color} />
        ) : (
          <path d="M18 22h2v6h-2z M20 16h2v6h-2z M18 14h2v2h-2z" fill={color} />
        )}
      </g>
      {/* Badan & Bahu */}
      <path d="M5 13h12v14H5z M4 16h14v10H4z M6 27h10v2H6z" fill={color} />
      {/* Kepala & Telinga Runcing Pixel */}
      <g className={isBlack ? 'animate-cat-lean' : ''}>
        <path d="M6 5h10v8H6z M5 7h12v4H5z M6 2h2v3H6z M7 1h1v1H7z M14 2h2v3h-2z M14 1h1v1h-1z" fill={color} />
        {/* Mata Berkedip Halus */}
        <rect x="8" y="8" width="1.5" height="1.5" fill={eyeColor} />
        <rect x="13" y="8" width="1.5" height="1.5" fill={eyeColor} />
      </g>
    </g>
  );
}

export default function MazeReward({ onPlayAgain, onBack }) {
  const [scene, setScene] = useState(0);
  const [fading, setFading] = useState(false);

  // Transisi layar gelap (fade to black) setiap 5.5 detik seperti di video
  useEffect(() => {
    const loop = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setScene((prev) => (prev === 0 ? 1 : 0));
        setFading(false);
      }, 650);
    }, 5500);
    return () => clearInterval(loop);
  }, []);

  const pixelStars = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        top: `${(i * 11 + 6) % 58}%`,
        left: `${(i * 17 + 4) % 94}%`,
        isCross: i % 4 === 0,
        delay: `${(i * 0.3).toFixed(1)}s`,
      })),
    []
  );

  const meteors = [
    { top: '14%', left: '78%', delay: '0s', dur: '3.6s' },
    { top: '22%', left: '42%', delay: '1.4s', dur: '4.1s' },
    { top: '10%', left: '92%', delay: '2.5s', dur: '3.8s' },
    { top: '32%', left: '65%', delay: '0.8s', dur: '4.4s' },
  ];

  return (
    <div
      className={`relative flex flex-col items-center justify-between min-h-dvh w-full overflow-hidden select-none transition-colors duration-700 ${
        scene === 0 ? 'bg-[#17193b]' : 'bg-[#1b2b65]'
      }`}
    >
      {/* Lapisan Fade-to-Black saat ganti scene */}
      <div
        className={`fixed inset-0 bg-black pointer-events-none z-40 transition-opacity duration-600 ${
          fading ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Bintang Pixel & Hujan Meteor Miring */}
      <div className="absolute inset-0 pointer-events-none">
        {pixelStars.map((s) =>
          s.isCross ? (
            <svg
              key={s.id}
              viewBox="0 0 5 5"
              shapeRendering="crispEdges"
              style={{ top: s.top, left: s.left, animationDelay: s.delay }}
              className="absolute w-2.5 h-2.5 animate-twinkle"
            >
              <path d="M2 0h1v5H2z M0 2h5v1H0z" fill="#ffffff" />
            </svg>
          ) : (
            <div
              key={s.id}
              style={{ top: s.top, left: s.left, animationDelay: s.delay }}
              className="absolute w-1 h-1 bg-white/90 animate-twinkle"
            />
          )
        )}

        {meteors.map((m, idx) => (
          <div
            key={idx}
            style={{
              top: m.top,
              left: m.left,
              animationDelay: m.delay,
              animationDuration: m.dur,
            }}
            className="absolute w-16 sm:w-24 h-[2px] bg-gradient-to-r from-white via-blue-100 to-transparent animate-shooting-star"
          />
        ))}
      </div>

      {/* Bagian Langit: Bulan & Awan Pixel Sesuai Scene */}
      {scene === 0 ? (
        <>
          {/* Bulan Sabit Pixel Ungu di Kanan Atas */}
          <svg
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="absolute top-12 right-12 sm:right-24 w-12 h-12 sm:w-16 sm:h-16 drop-shadow-[0_0_12px_rgba(196,181,253,0.4)]"
          >
            <path
              d="M6 1h5v1H6z M4 2h8v1H4z M3 3h4v1H3z M2 4h3v2H2z M1 6h3v4H1z M2 10h3v2H2z M3 12h4v1H3z M4 13h8v1H4z M6 14h5v1H6z M10 12h3v1h-3z"
              fill="#a78bfa"
            />
            <path d="M5 2h4v1H5z M3 4h2v2H3z M2 6h2v4H2z M3 10h2v2H3z M5 13h4v1H5z" fill="#ddd6fe" />
          </svg>

          {/* Awan-awan Pixel Ungu Melayang */}
          <PixelCloud
            palette={['#9370db', '#6d4aff', '#483285']}
            className="absolute top-[22%] left-[4%] w-40 sm:w-64 opacity-95"
          />
          <PixelCloud
            palette={['#9370db', '#6d4aff', '#483285']}
            className="absolute top-[27%] right-[2%] w-36 sm:w-56 opacity-95"
          />
          <PixelCloud
            palette={['#8162c9', '#5b3cc4', '#3b2770']}
            className="absolute top-[46%] left-[18%] w-28 sm:w-40 opacity-90"
          />
          <PixelCloud
            palette={['#8162c9', '#5b3cc4', '#3b2770']}
            className="absolute top-[48%] right-[14%] w-32 sm:w-48 opacity-90"
          />
        </>
      ) : (
        <>
          {/* Bulan Purnama Pixel Putih di Kiri Atas */}
          <svg
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="absolute top-10 left-10 sm:left-20 w-14 h-14 sm:w-20 sm:h-20 drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]"
          >
            <path
              d="M5 1h6v1H5z M3 2h10v1H3z M2 3h12v2H2z M1 5h14v6H1z M2 11h12v2H2z M3 13h10v1H3z M5 14h6v1H5z"
              fill="#f8fafc"
            />
          </svg>

          {/* Gumpalan Awan Pixel Biru Besar di Bawah Kiri-Tengah */}
          <PixelCloud
            palette={['#93a8dc', '#6b82be', '#495d94']}
            className="absolute bottom-[12%] -left-8 w-72 sm:w-[460px] opacity-95"
          />
          <PixelCloud
            palette={['#8298cf', '#5b72ad', '#3e5185']}
            className="absolute bottom-[6%] left-[25%] w-64 sm:w-[400px] opacity-95"
          />
        </>
      )}

      {/* Teks Romantis Halus di Atas */}
      <p className="mt-10 text-xs sm:text-sm font-mono text-indigo-200/85 tracking-widest z-20 animate-pulse">
        {scene === 0 ? 'Under the same night sky...' : 'Always by your side 🐾'}
      </p>

      {/* Adegan Utama Pixel Art Kucing Hitam & Putih */}
      <div className="relative w-full max-w-3xl mt-auto z-10 pointer-events-none">
        {scene === 0 ? (
          /* Scene 1: Tebing Gelap + Kucing di Tengah */
          <svg viewBox="0 0 320 130" shapeRendering="crispEdges" className="w-full h-auto block">
            {/* Tanah / Tebing Pixel Gelap */}
            <path d="M0 96h245v4H0z M0 100h260v30H0z" fill="#090a1a" />
            <path d="M0 94h235v2H0z" fill="#2e2963" />

            {/* Kucing Hitam & Putih Duduk Bersebelahan */}
            <PixelCat color="#05050a" isBlack={true} x={118} y={67} />
            <PixelCat color="#ffffff" isBlack={false} x={144} y={68} />
          </svg>
        ) : (
          /* Scene 2: Atap Miring & Jendela Rumah di Kanan */
          <svg viewBox="0 0 320 140" shapeRendering="crispEdges" className="w-full h-auto block">
            {/* Dinding & Jendela Kamar Pixel di Kanan */}
            <path d="M255 15h65v105h-65z" fill="#312e68" />
            <path d="M268 30h38v55h-38z" fill="#1e1b4b" />
            <path d="M272 34h30v47h-30z" fill="#4c1d95" />
            <path d="M286 34h2v47h-2z M272 56h30v2h-30z" fill="#312e68" />

            {/* Atap Miring Pixel */}
            <polygon points="155,140 320,92 320,140" fill="#23254f" />
            <polygon points="145,140 320,88 320,94 162,140" fill="#474985" />

            {/* Kucing Hitam & Putih Duduk di Atas Atap Miring */}
            <PixelCat color="#05050a" isBlack={true} x={208} y={84} />
            <PixelCat color="#ffffff" isBlack={false} x={232} y={78} />
          </svg>
        )}
      </div>

      {/* Tombol Play Again & Back to Menu Mengambang di Bawah */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30">
        <button
          type="button"
          onClick={onPlayAgain}
          className="px-5 py-1.5 rounded-full bg-pink-500/90 text-white text-xs font-bold shadow-lg hover:bg-pink-400 active:scale-95 transition-transform cursor-pointer backdrop-blur-xs"
        >
          Play Again 💞
        </button>
        <button
          type="button"
          onClick={onBack}
          className="text-[11px] text-indigo-200/80 underline cursor-pointer"
        >
          ← Back to Menu
        </button>
      </div>
    </div>
  );
}
