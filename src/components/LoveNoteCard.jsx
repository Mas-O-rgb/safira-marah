import React, { useState, useEffect } from 'react';

export default function LoveNoteCard() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  // Placeholder vektor bunga pastel (ganti dengan '/foto1.jpg', dll di folder public/)
  const defaultPlaceholder =
    "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' fill='%23ffe4e6'/><text x='50%' y='52%' dominant-baseline='middle' text-anchor='middle' font-size='48'>🌸</text></svg>";

  const photos = [
    { id: 1, src: defaultPlaceholder, rot: '-5deg' },
    { id: 2, src: defaultPlaceholder, rot: '4deg' },
    { id: 3, src: defaultPlaceholder, rot: '-4deg' },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-dvh w-full bg-[#4a4448] overflow-hidden px-4 py-10 select-none">
      {/* Cahaya latar lembut */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#635b60_0%,_#3d383b_100%)]" />

      {/* Kontainer Utama Kartu + Buket */}
      <div className="relative w-full max-w-[350px] sm:max-w-[440px] z-10">
        {/* Kertas Kartu Bergerigi (Stamp Card) */}
        <div
          className={`relative stamp-card bg-[#fdfbf7] shadow-[0_20px_50px_rgba(0,0,0,0.45)] px-6 py-7 sm:px-8 sm:py-9 transition-all duration-1000 ${
            revealed ? 'opacity-100 scale-100' : 'opacity-90 scale-95'
          }`}
        >
          {/* Prangko Bunga di Pojok Kanan Atas */}
          <div className="absolute top-4 right-5 w-10 h-11 sm:w-11 sm:h-12 border border-dashed border-rose-300 bg-rose-50/90 p-1 flex flex-col items-center justify-center shadow-xs rotate-3">
            <span className="text-base sm:text-lg leading-none">🌸</span>
            <span className="text-[6px] sm:text-[7px] text-rose-400 font-serif mt-0.5 tracking-widest uppercase">
              For You
            </span>
          </div>

          {/* Layout 2 Kolom Sejajar: Polaroid di Kiri, Surat di Kanan */}
          <div className="flex flex-row items-center gap-4 sm:gap-5">
            {/* Kolom Kiri: 3 Foto Polaroid */}
            <div className="flex flex-col gap-2.5 shrink-0 w-[78px] sm:w-[98px]">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  style={{ transform: `rotate(${photo.rot})` }}
                  className="bg-white p-1 pb-2.5 shadow-md border border-gray-100 transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src={photo.src}
                    alt={`Memory ${photo.id}`}
                    className="w-full h-12 sm:h-15 object-cover bg-rose-50"
                  />
                </div>
              ))}
            </div>

            {/* Kolom Kanan: Teks Surat Rata Kiri & Rapi */}
            <div className="flex-1 text-left pt-2 pr-6 sm:pr-8 text-[#4b4246] font-handwriting">
              <p className="text-xl sm:text-2xl font-bold text-rose-700 mb-1.5">
                Dearest You,
              </p>
              <p className="text-[17px] sm:text-xl leading-[1.28] mb-2.5">
                I don&apos;t know the right words, but I keep thinking about you anyway — the way you speak, the way you make ordinary moments feel a little lighter.
              </p>
              <p className="text-[17px] sm:text-xl leading-[1.28]">
                Thank you for being my favorite part of the day. Always.
              </p>
            </div>
          </div>
        </div>

        {/* Buket Bunga Mawar Pink di Pojok Kanan Bawah Kartu */}
        <button
          type="button"
          onClick={() => setRevealed((prev) => !prev)}
          style={{
            transform: revealed
              ? 'translate(22%, 22%) rotate(16deg) scale(0.85)'
              : 'translate(-50%, -50%) rotate(-10deg) scale(1.15)',
          }}
          className={`absolute z-30 cursor-pointer transition-all duration-1000 ease-in-out focus:outline-none ${
            revealed ? 'bottom-0 right-0' : 'top-1/2 left-1/2'
          }`}
          title="Klik untuk menggeser buket"
        >
          <svg viewBox="0 0 180 220" className="w-32 h-40 sm:w-40 sm:h-48 drop-shadow-2xl">
            <polygon points="40,95 140,95 95,205 85,205" fill="#f5ebe0" stroke="#e3d5ca" strokeWidth="2" />
            <polygon points="55,95 125,95 92,205 88,205" fill="#edede9" />
            <path d="M72 150 Q90 162 108 150 Q95 170 90 160 Q85 170 72 150 Z" fill="#f472b6" />
            <path d="M88 158 L78 182 M92 158 L102 182" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
            {[
              { cx: 65, cy: 70, r: 22, c: '#fbcfe8' },
              { cx: 115, cy: 70, r: 22, c: '#f9a8d4' },
              { cx: 90, cy: 55, r: 24, c: '#f472b6' },
              { cx: 52, cy: 90, r: 20, c: '#f9a8d4' },
              { cx: 128, cy: 90, r: 20, c: '#fbcfe8' },
              { cx: 78, cy: 88, r: 23, c: '#fce7f3' },
              { cx: 105, cy: 88, r: 23, c: '#f472b6' },
              { cx: 90, cy: 102, r: 20, c: '#fbcfe8' },
            ].map((rose, idx) => (
              <g key={idx}>
                <circle cx={rose.cx} cy={rose.cy} r={rose.r} fill={rose.c} />
                <circle cx={rose.cx} cy={rose.cy} r={rose.r * 0.55} fill="#ec4899" opacity="0.25" />
                <circle cx={rose.cx} cy={rose.cy} r={rose.r * 0.25} fill="#db2777" opacity="0.35" />
              </g>
            ))}
          </svg>
        </button>
      </div>

      {/* Petunjuk Bawah */}
      <p className="mt-10 text-xs text-stone-300/75 font-serif italic z-10">
        {revealed ? 'tap the bouquet to toggle' : 'opening your note...'}
      </p>
    </div>
  );
}
