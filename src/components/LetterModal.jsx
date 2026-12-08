import React, { useState, useEffect } from 'react';

const PARAGRAPHS = [
  'Hay, Kurrrr.\nSemangat selalu ya, Safira yang cantik dan manis. Aku yakin kamu anak yang kuat. Seberat apa pun keadaannya, serumit apa pun, dan secapek apa pun masalahnya, kamu harus percaya pada diri sendiri. Kamu pasti bisa melewati semuanya dan aku yakin kamu pasti bisa.',
  'tetaplah jadi gadis cantik yang punya berjuta-juta energi untuk ceria, teruslah ukir karirmu dengan penuh semangat dan tetaplah melangkah dengan langkah kecil yang penuh rasa syukur. \n Aku si MASO masih disini buat Safiraaa, Aku engga kemana-mana. Maaf ya kemarin buat kamu kesel, Aku sayang sama kamuu. hehehe malu',
];

const POLAROID_PHOTOS = [
  { id: 1, src: '/1.jpg', caption: 'Always us', rotate: '-rotate-3' },
  { id: 2, src: '/2.jpg', caption: 'My favorite', rotate: 'rotate-2' },
  { id: 3, src: '/3.jpg', caption: 'Sweet days', rotate: '-rotate-2' },
  { id: 4, src: '/4.jpg', caption: 'Forever', rotate: 'rotate-3' },
];

export default function LetterModal({ onClose }) {
  const [isOpen, setIsOpen]= useState(false);
  const [p1Text, setP1Text] = useState('');
  const [p2Text, setP2Text] = useState('');

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsOpen(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 260);
  };

  useEffect(() => {
    const chars1 = Array.from(PARAGRAPHS[0]);
    const chars2 = Array.from(PARAGRAPHS[1]);
    let idx1 = 0;
    let idx2 = 0;
    let timer2 = null;

    const startDelay = setTimeout(() => {
      const timer1 = setInterval(() => {
        idx1 += 1;
        setP1Text(chars1.slice(0, idx1).join(''));
        if (idx1 >= chars1.length) {
          clearInterval(timer1);
          setTimeout(() => {
            timer2 = setInterval(() => {
              idx2 += 1;
              setP2Text(chars2.slice(0, idx2).join(''));
              if (idx2 >= chars2.length) clearInterval(timer2);
            }, 30);
          }, 280);
        }
      }, 30);
    }, 250);

    return () => {
      clearTimeout(startDelay);
      if (timer2) clearInterval(timer2);
    };
  }, []);

  const isTypingP1 = p1Text.length < Array.from(PARAGRAPHS[0]).length;
  const isTypingP2 = !isTypingP1 && p2Text.length < Array.from(PARAGRAPHS[1]).length;

  return (
    <div
      onClick={handleClose}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-xs transition-opacity duration-300 ${
        isOpen ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Wrapper Kertas Surat Bergigi (Postage Stamp Paper) */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          backgroundImage: 'radial-gradient(circle at 10px 10px, transparent 6px, #fffdf9 6.5px)',
          backgroundSize: '20px 20px',
          backgroundPosition: '-10px -10px',
        }}
        className={`relative w-full max-w-lg p-3 sm:p-4 drop-shadow-[0_22px_45px_rgba(0,0,0,0.28)] transition-all duration-300 max-h-[90dvh] overflow-y-auto ${
          isOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-75 translate-y-8 opacity-0'
        }`}
      >
        {/* Lembar Kertas Bagian Dalam */}
        <div className="relative bg-[#fffdf9] border border-stone-200/80 px-5 sm:px-8 pt-6 pb-8 shadow-inner">
          {/* Klip Kertas Logam di Sisi Kanan */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-14 rounded-full border-2 border-zinc-400 bg-transparent shadow-xs pointer-events-none"
          >
            <div className="mx-auto mt-1.5 w-2.5 h-9 rounded-full border border-zinc-400" />
          </div>

          {/* Tombol Tutup Merah */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close letter"
            className="absolute top-3 right-3 z-30 w-7 h-7 rounded-full bg-rose-500 text-white text-xs font-bold shadow flex items-center justify-center hover:bg-rose-600 active:scale-90 transition-all cursor-pointer"
          >
            ✕
          </button>

          {/* Header Surat "Dearest, Safira" */}
          <div className="text-center border-b border-dashed border-rose-200 pb-3 mb-4">
            <p className="font-brush text-2xl sm:text-3xl text-rose-500 leading-tight">
              Buat,
            </p>
            <p className="font-brush text-xl sm:text-2xl text-gray-700 -mt-1">
              Kurnia Ayu Aiza Safira
            </p>
          </div>

          {/* Isi Teks Surat Bergaris Halus */}
          <div
            style={{
              backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #f3e8e2 28px)',
            }}
            className="space-y-4 font-brush text-base sm:text-lg text-gray-700 leading-[28px] min-h-[190px] px-1"
          >
            <p className="whitespace-pre-line">
              {p1Text}
              {isTypingP1 && (
                <span className="inline-block w-0.5 h-4 bg-rose-500 ml-0.5 animate-pulse align-middle" />
              )}
            </p>

            {p2Text.length > 0 && (
              <p className="whitespace-pre-line">
                {p2Text}
                {isTypingP2 && (
                  <span className="inline-block w-0.5 h-4 bg-rose-500 ml-0.5 animate-pulse align-middle" />
                )}
              </p>
            )}
          </div>

          {/* Bagian Bawah: Deretan Foto Polaroid & Prangko Bunga */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 px-4 my-6">
            {POLAROID_PHOTOS.map((item) => (
              <div
                key={item.id}
                className={`bg-white p-2.5 pb-4 rounded-sm shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-gray-100 transition-transform duration-300 hover:scale-105 hover:rotate-0 ${item.rotate}`}
              >
                {/* Bingkai Foto */}
                <div className="w-28 h-32 sm:w-32 sm:h-36 bg-rose-50 overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Tulisan Bawah Polaroid */}
                <p className="mt-2.5 text-center font-serif italic text-xs sm:text-sm text-gray-600">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
