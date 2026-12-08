import React, { useState, useEffect, useMemo, useRef } from 'react';

const TITLE_TEXT = 'Yeayy, Akhirnya mereka bertemu. Makasih ya piw';

function PixelCloud({ className, palette }) {
  return (
    <svg viewBox="0 0 64 24" shapeRendering="crispEdges" className={className}>
      <path d="M4 16h56v4H4z M8 14h48v2H8z" fill={palette[2]} />
      <path d="M10 10h44v4H10z M6 12h52v2H6z M16 6h14v4H16z M34 8h14v2H34z" fill={palette[1]} />
      <path d="M18 4h10v2H18z M14 6h4v2h-4z M36 6h10v2H36z M10 10h6v2h-6z" fill={palette[0]} />
    </svg>
  );
}

function PixelCat({ color, isBlack, x, y, scale = 1.65 }) {
  const eyeColor = isBlack ? '#fde047' : '#38bdf8';
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ekor Pixel Tersambung Rapat ke Badan */}
      <g className={isBlack ? 'animate-tail-left' : 'animate-tail-right'}>
        {isBlack ? (
          <path d="M3 22h3v3H3z M1 17h2v6H1z M3 15h2v2H3z" fill={color} />
        ) : (
          <path d="M16 22h3v3h-3z M19 17h2v6h-2z M17 15h2v2h-2z" fill={color} />
        )}
      </g>
      {/* Badan & Bahu */}
      <path d="M5 13h12v14H5z M4 16h14v10H4z M6 27h10v2H6z" fill={color} />
      {/* Kepala & Telinga Runcing Pixel */}
      <g className={isBlack ? 'animate-cat-lean' : ''}>
        <path d="M6 5h10v8H6z M5 7h12v4H5z M6 2h2v3H6z M7 1h1v1H7z M14 2h2v3h-2z M14 1h1v1h-1z" fill={color} />
        {/* Mata */}
        <rect x="8" y="8" width="1.5" height="1.5" fill={eyeColor} />
        <rect x="13" y="8" width="1.5" height="1.5" fill={eyeColor} />
      </g>
    </g>
  );
}

export default function MazeReward({ onPlayAgain, onBack }) {
  const [scene, setScene] = useState(0);
  const [fading, setFading] = useState(false);
  const [typedTitle, setTypedTitle] = useState('');
  const [showSub, setShowSub] = useState(false);
  const audioRef = useRef(null);

  // Animasi ketik judul atas "Akhirnya mereka bertemu"
  useEffect(() => {
    const chars = Array.from(TITLE_TEXT);
    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      setTypedTitle(chars.slice(0, idx).join(''));
      if (idx >= chars.length) {
        clearInterval(timer);
        setTimeout(() => setShowSub(true), 250);
      }
    }, 65);
    return () => clearInterval(timer);
  }, []);

  // Lagu Latar
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.55;
    audio.play().catch(() => {
      const resumeOnTap = () => {
        audio.play().catch(() => {});
        window.removeEventListener('pointerdown', resumeOnTap);
      };
      window.addEventListener('pointerdown', resumeOnTap);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // Transisi antar-scene setiap 5.5 detik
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
        top: `${(i * 11 + 6) % 52}%`,
        left: `${(i * 17 + 4) % 94}%`,
        isCross: i % 4 === 0,
        delay: `${(i * 0.3).toFixed(1)}s`,
      })),
    []
  );

  const meteors = [
    { top: '12%', left: '78%', delay: '0s', dur: '3.6s' },
    { top: '20%', left: '42%', delay: '1.4s', dur: '4.1s' },
    { top: '9%', left: '92%', delay: '2.5s', dur: '3.8s' },
    { top: '28%', left: '65%', delay: '0.8s', dur: '4.4s' },
  ];

  return (
    <div
      className={`relative flex flex-col items-center justify-between min-h-dvh w-full overflow-hidden select-none transition-colors duration-700 ${
        scene === 0 ? 'bg-[#17193b]' : 'bg-[#1b2b65]'
      }`}
    >
      {/* Lagu Latar */}
      <audio ref={audioRef} src="/night-song.mp3" autoPlay loop playsInline />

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

      {/* Bulan & Awan Pixel */}
      {scene === 0 ? (
        <>
          <svg
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="absolute top-24 right-8 sm:right-24 w-12 h-12 sm:w-16 sm:h-16 drop-shadow-[0_0_12px_rgba(196,181,253,0.4)]"
          >
            <path
              d="M6 1h5v1H6z M4 2h8v1H4z M3 3h4v1H3z M2 4h3v2H2z M1 6h3v4H1z M2 10h3v2H2z M3 12h4v1H3z M4 13h8v1H4z M6 14h5v1H6z M10 12h3v1h-3z"
              fill="#a78bfa"
            />
            <path d="M5 2h4v1H5z M3 4h2v2H3z M2 6h2v4H2z M3 10h2v2H3z M5 13h4v1H5z" fill="#ddd6fe" />
          </svg>

          <PixelCloud
            palette={['#9370db', '#6d4aff', '#483285']}
            className="absolute top-[24%] left-[4%] w-36 sm:w-64 opacity-95"
          />
          <PixelCloud
            palette={['#9370db', '#6d4aff', '#483285']}
            className="absolute top-[28%] right-[2%] w-32 sm:w-56 opacity-95"
          />
        </>
      ) : (
        <>
          <svg
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="absolute top-24 left-8 sm:left-20 w-14 h-14 sm:w-20 sm:h-20 drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]"
          >
            <path
              d="M5 1h6v1H5z M3 2h10v1H3z M2 3h12v2H2z M1 5h14v6H1z M2 11h12v2H2z M3 13h10v1H3z M5 14h6v1H5z"
              fill="#f8fafc"
            />
          </svg>

          <PixelCloud
            palette={['#93a8dc', '#6b82be', '#495d94']}
            className="absolute top-[26%] -left-6 w-60 sm:w-[420px] opacity-90"
          />
          <PixelCloud
            palette={['#8298cf', '#5b72ad', '#3e5185']}
            className="absolute top-[31%] right-0 w-52 sm:w-[360px] opacity-90"
          />
        </>
      )}

                  {/* Judul Utama di Atas dengan Animasi Ketik & Cahaya Lembut */}
      <div className="relative z-20 mt-9 px-4 text-center">
        <h1
          style={{
            color: '#ffffff',
            textShadow: '0 0 12px rgba(244, 114, 182, 0.9), 0 0 24px rgba(236, 72, 153, 0.6)',
          }}
          className="text-xl sm:text-3xl font-serif font-extrabold tracking-wide text-white animate-pulse"
        >
          {typedTitle}
          {typedTitle.length < TITLE_TEXT.length && (
            <span className="inline-block w-0.5 h-6 sm:h-7 bg-pink-300 ml-1 animate-ping align-middle" />
          )}
        </h1>
      </div>


            {/* Adegan Utama Pixel Art Kucing + Bangunan Lengkap */}
      <div className="relative w-full max-w-2xl mt-auto flex flex-col items-center justify-end z-10 pointer-events-none">
        {scene === 0 ? (
          /* Scene 1: Bangunan Balkon / Tebing Batu Lengkap Membentang Penuh */
          <svg viewBox="0 0 240 165" shapeRendering="crispEdges" className="w-full h-auto block">
            <path d="M18 88h204v4H18z" fill="#4c4494" />
            <path d="M14 92h212v8H14z" fill="#1e1b4b" />
            <path d="M22 100h196v65H22z" fill="#0d0f2b" />
            <path d="M22 100h12v65H22z M206 100h12v65h-12z" fill="#171a42" />
            <rect x="48" y="112" width="24" height="32" fill="#1e1b4b" />
            <rect x="52" y="116" width="16" height="24" fill="#312e81" />
            <rect x="168" y="112" width="24" height="32" fill="#1e1b4b" />
            <rect x="172" y="116" width="16" height="24" fill="#312e81" />

            <PixelCat color="#05050a" isBlack={true} x={74} y={41} scale={1.65} />
            <PixelCat color="#ffffff" isBlack={false} x={118} y={42} scale={1.65} />
          </svg>
        ) : (
          /* Scene 2: Bangunan Rumah Lengkap dengan Atap Miring, Loteng, Dinding, & Jendela */
          <svg viewBox="0 0 240 175" shapeRendering="crispEdges" className="w-full h-auto block">
            <path d="M174 8h10v14h-10z" fill="#252254" />
            <path d="M172 6h14v3h-14z" fill="#474985" />
            <path d="M168 20h60v95h-60z" fill="#2e2b63" />
            <polygon points="162,20 198,6 234,20" fill="#474985" />
            <rect x="180" y="32" width="34" height="46" fill="#1e1b4b" />
            <rect x="184" y="36" width="26" height="38" fill="#5b21b6" />
            <path d="M196 36h2v38h-2z M184 54h26v2h-26z" fill="#2e2b63" />

            <polygon points="14,122 232,74 232,122" fill="#23254f" />
            <polygon points="8,122 232,68 232,75 18,122" fill="#525599" />

            <path d="M18 122h210v53H18z" fill="#16183b" />
            <path d="M18 122h210v4H18z" fill="#0f112b" />
            {/* Jendela Lantai Bawah */}
            <rect x="46" y="136" width="28" height="26" fill="#1e1b4b" />
            <rect x="50" y="140" width="20" height="18" fill="#3730a3" />
            <rect x="112" y="136" width="28" height="26" fill="#1e1b4b" />
            <rect x="116" y="140" width="20" height="18" fill="#3730a3" />

            {/* Kucing Hitam & Putih Besar Duduk di Atas Atap Miring */}
            <PixelCat color="#05050a" isBlack={true} x={74} y={59} scale={1.6} />
            <PixelCat color="#ffffff" isBlack={false} x={118} y={49} scale={1.6} />
          </svg>
        )}
      </div>

      {/* Tombol Play Again & Back to Menu Mengambang di Bawah */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30">
        <button
          type="button"
          onClick={onPlayAgain}
          className="px-6 py-2 rounded-full bg-pink-500/95 text-white text-xs sm:text-sm font-bold shadow-lg hover:bg-pink-400 active:scale-95 transition-transform cursor-pointer backdrop-blur-xs"
        >
          Play Again 💞
        </button>
        <button
          type="button"
          onClick={onBack}
          className="text-xs text-indigo-200/85 hover:text-white underline cursor-pointer"
        >
          ← Back to Menu
        </button>
      </div>
    </div>
  );
}
