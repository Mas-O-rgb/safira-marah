import React, { useState, useEffect, useRef } from 'react';

const RECIPIENT_NAME = 'Kurnia Ayu Aiza Safira';
const SIGNER_NAME = 'Oki Ramadhan';

export default function BestGirlCertificate({ onOpenGames }) {
  const sectionRef = useRef(null);
  const [inViewCount, setInViewCount] = useState(0);
  const [typedName, setTypedName] = useState('');
  const [typedSigner, setTypedSigner] = useState('');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInViewCount((c) => c + 1);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inViewCount === 0) return;

    setTypedName('');
    setTypedSigner('');

    const nameChars = Array.from(RECIPIENT_NAME);
    const signerChars = Array.from(SIGNER_NAME);
    let idx1 = 0;
    let idx2 = 0;
    let timer2 = null;

    const timer1 = setInterval(() => {
      idx1 += 1;
      setTypedName(nameChars.slice(0, idx1).join(''));
      if (idx1 >= nameChars.length) {
        clearInterval(timer1);
        setTimeout(() => {
          timer2 = setInterval(() => {
            idx2 += 1;
            setTypedSigner(signerChars.slice(0, idx2).join(''));
            if (idx2 >= signerChars.length) clearInterval(timer2);
          }, 65);
        }, 220);
      }
    }, 55);

    return () => {
      clearInterval(timer1);
      if (timer2) clearInterval(timer2);
    };
  }, [inViewCount]);

  return (
    <>
      {/* Slide Sertifikat Mewah & Kontras Tinggi */}
            <section
        ref={sectionRef}
        className="relative w-full flex flex-col items-center justify-center px-4 pt-8 pb-1 z-20"
      >

        {/* Bingkai Luar Berlapis */}
        <div className="relative w-full max-w-lg rounded-[30px] bg-gradient-to-br from-[#881337] via-[#be123c] to-[#e11d48] p-3.5 sm:p-4 shadow-[0_26px_65px_rgba(136,19,55,0.35)]">
          {/* Badge Official Award di Atas */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-6 py-1.5 rounded-full bg-[#881337] border-2 border-[#fde68a] shadow-lg flex items-center gap-2 whitespace-nowrap">
            <span className="text-xs">👑</span>
            <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.2em] text-[#fef3c7] uppercase">
              OFFICIAL AWARD
            </span>
            <span className="text-xs">👑</span>
          </div>

          {/* Lembar Dalam Sertifikat (Latar Putih-Ivory Terang agar Kontras Maksimal) */}
          <div className="relative rounded-[22px] bg-gradient-to-b from-[#ffffff] via-[#fffbfc] to-[#fff1f2] border-2 border-[#fda4af] px-5 sm:px-9 pt-10 pb-8 text-center overflow-hidden shadow-inner">
            {/* Bingkai Garis Tipis di Dalam */}
            <div className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-dashed border-rose-300/90" />

            {/* Ornamen Sudut Dekoratif */}
            <span className="pointer-events-none absolute top-4 left-4 text-rose-400 text-sm">✦</span>
            <span className="pointer-events-none absolute top-4 right-4 text-rose-400 text-sm">✦</span>
            <span className="pointer-events-none absolute bottom-4 left-4 text-rose-400 text-sm">✦</span>
            <span className="pointer-events-none absolute bottom-4 right-4 text-rose-400 text-sm">✦</span>

            {/* Subjudul Atas */}
            <p className="relative text-[11px] sm:text-xs font-extrabold tracking-[0.22em] text-[#9f1239] uppercase">
              ★ PENGHARGAAN KHUSUS ★
            </p>

            {/* Judul Utama */}
            <h2
  style={{ color: '#881337' }}
  className="relative mt-1.5 text-3xl sm:text-4xl font-black tracking-wider text-[#881337]"
>
  SERTIFIKAT
</h2>


            {/* Pita Kategori */}
            <div className="relative mt-3 inline-block px-6 py-1.5 rounded-full bg-gradient-to-r from-[#9f1239] via-[#be123c] to-[#db2777] text-white text-[11px] sm:text-xs font-extrabold tracking-widest uppercase shadow-md">
              PEREMPUAN TERKUAT &amp; TERBAIK
            </div>

            <p className="relative mt-5 text-[11px] sm:text-xs font-bold tracking-[0.15em] text-[#4b5563] uppercase">
              SERTIFIKAT INI DENGAN BANGGA DIBERIKAN KEPADA
            </p>

            {/* Nama Penerima dengan Garis Bawah Elegan */}
            <div className="relative mt-3 mb-2 min-h-[48px] flex flex-col items-center justify-center">
              <p className="font-brush text-3xl sm:text-4xl text-[#881337] tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
                {typedName}
                {typedName.length < RECIPIENT_NAME.length && (
                  <span className="inline-block w-0.5 h-7 bg-[#be123c] ml-0.5 animate-pulse align-middle" />
                )}
              </p>
              <div className="mt-1.5 h-[2px] w-56 sm:w-64 bg-gradient-to-r from-transparent via-[#be123c]/60 to-transparent rounded-full" />
            </div>

            {/* Deskripsi Penghargaan dengan Teks Gelap Kontras Tinggi */}
            <p className="relative mt-4 text-xs sm:text-sm font-medium leading-relaxed text-[#1f2937] max-w-md mx-auto">
              Untuk <span className="font-bold text-[#881337]">Kurnia Ayu Aiza Safira</span> wanita tangguh yang selalu berdiri tegak, sosok terbaik yang menerangi hari, hati terkuat di balik senyum hangat, dan mandiri dalam segala hal apapun yang menginspirasi setiap langkah.
            </p>

            {/* Footer Tanda Tangan, Segel Medali, & Masa Berlaku */}
            <div className="relative mt-8 pt-4 border-t border-rose-200/80 grid grid-cols-3 items-end gap-2">
              {/* Kiri: Tanda Tangan */}
              <div className="text-left">
                <p className="font-brush text-lg sm:text-xl text-[#881337] min-h-[28px]">
                  {typedSigner}
                  {typedName.length === RECIPIENT_NAME.length &&
                    typedSigner.length < SIGNER_NAME.length && (
                      <span className="inline-block w-0.5 h-4 bg-[#be123c] ml-0.5 animate-pulse align-middle" />
                    )}
                </p>
                <div className="h-[1.5px] w-24 sm:w-28 bg-[#881337]/40 my-1" />
                <p className="text-[11px] font-bold text-[#374151]">Panitia</p>
              </div>

              {/* Tengah: Medali Segel Emas-Maroon */}
              <div className="flex flex-col items-center justify-center">
                <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-[#f59e0b] via-[#fbbf24] to-[#b45309] p-1 shadow-lg flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-[#fffbeb] border-2 border-[#d97706] flex flex-col items-center justify-center text-center leading-none">
                    <span className="text-xs sm:text-sm font-black text-[#78350f]">100%</span>
                    <span className="mt-0.5 text-[7px] sm:text-[8px] font-extrabold text-[#92400e] tracking-tighter uppercase">
                      BEST GIRL
                    </span>
                  </div>
                </div>
              </div>

              {/* Kanan: Masa Berlaku dengan Kontras Jelas */}
              <div className="text-right">
                <p className="text-xs sm:text-sm font-extrabold text-[#881337] leading-snug">
                  Berlaku Seumur Hidup
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#374151]">
                  asal jadi WNI
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide Penutup Setelah Sertifikat: Ajakan Main Mini Games */}
         <section className="relative w-full flex flex-col items-center justify-center px-4 pt-3 pb-16 text-center z-20">

        <div className="w-full max-w-md rounded-[32px] bg-white/95 backdrop-blur-md border-2 border-rose-300 px-6 py-10 shadow-[0_20px_50px_rgba(190,18,60,0.18)] flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center text-3xl mb-4 animate-bounce shadow-inner">
            🎮💖
          </div>

          <p className="text-lg sm:text-xl font-serif italic font-bold text-[#1f2937] leading-relaxed mb-6">
            &ldquo;main game dulu yu piw biar ga stress hehehe&rdquo;
          </p>

          <button
            type="button"
            onClick={onOpenGames}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#9f1239] via-[#be123c] to-[#e11d48] text-white text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(190,18,60,0.35)] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
          >
            <span>Mini Games</span>
            <span>🎮</span>
          </button>
        </div>
      </section>
    </>
  );
}
