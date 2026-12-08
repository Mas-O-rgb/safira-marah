import React, { useState, useEffect, useRef, useMemo } from 'react';
import { toPng } from 'html-to-image';

const RECIPIENT_NAME = 'Kurnia Ayu Aiza Safira';
const SIGNATURE_NAME = 'Oki Ramadhan';

export default function BestGirlCertificate() {
  const [typedName, setTypedName] = useState('');
  const [typedSignature, setTypedSignature] = useState('');
  const [inView, setInView] = useState(false);
  const [wish, setWish] = useState('');
  const [wishSent, setWishSent] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const sectionRef = useRef(null);
  const certificateRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Animasi mengetik nama penerima, lalu dilanjutkan tanda tangan Oki Ramadhan
  useEffect(() => {
    if (!inView) return;
    const nameChars = Array.from(RECIPIENT_NAME);
    const sigChars = Array.from(SIGNATURE_NAME);
    let nameIdx = 0;
    let sigIdx = 0;
    let sigTimer = null;

    const nameTimer = setInterval(() => {
      nameIdx += 1;
      setTypedName(nameChars.slice(0, nameIdx).join(''));
      if (nameIdx >= nameChars.length) {
        clearInterval(nameTimer);
        sigTimer = setInterval(() => {
          sigIdx += 1;
          setTypedSignature(sigChars.slice(0, sigIdx).join(''));
          if (sigIdx >= sigChars.length) clearInterval(sigTimer);
        }, 120);
      }
    }, 110);

    return () => {
      clearInterval(nameTimer);
      if (sigTimer) clearInterval(sigTimer);
    };
  }, [inView]);

  const sparkles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        top: `${(i * 17 + 8) % 90}%`,
        left: `${(i * 23 + 6) % 92}%`,
        delay: `${(i * 0.3).toFixed(2)}s`,
        emoji: ['✨', '⭐', '💙', '💫'][i % 4],
      })),
    []
  );

  const handleSendWish = (e) => {
    e.preventDefault();
    if (!wish.trim()) return;
    setWishSent(true);
  };

  // Fungsi untuk mengunduh sertifikat sebagai gambar PNG
  const handleDownloadCertificate = async () => {
    if (!certificateRef.current || isDownloading) return;

    try {
      setIsDownloading(true);
      // Pastikan teks penuh muncul sebelum di-capture
      setTypedName(RECIPIENT_NAME);
      setTypedSignature(SIGNATURE_NAME);

      // Tunggu sebentar agar DOM selesai me-render teks lengkap & tanpa kursor ketik
      await new Promise((resolve) => setTimeout(resolve, 150));

      const dataUrl = await toPng(certificateRef.current, {
        cacheBust: true,
        pixelRatio: 3, // Resolusi tinggi (HD) agar tidak pecah saat disimpan
        backgroundColor: 'transparent',
      });

      const link = document.createElement('a');
      link.download = `Sertifikat-${RECIPIENT_NAME.replace(/\s+/g, '-')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Gagal mengunduh sertifikat:', error);
      alert('Maaf, gagal menyimpan sertifikat. Silakan coba lagi.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center w-full px-4 pt-6 pb-28 z-20"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {sparkles.map((s) => (
          <span
            key={s.id}
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
            className="absolute text-sm sm:text-base animate-twinkle"
          >
            {s.emoji}
          </span>
        ))}
      </div>

      <div className="relative w-full max-w-md z-10">
        {/* Area Sertifikat yang akan di-capture menjadi gambar */}
        <div ref={certificateRef} className="pt-4 pb-2 px-1">
          <div className="flex justify-center -mb-4 relative z-20">
            <div className="px-6 py-1.5 bg-gradient-to-r from-sky-300 via-blue-200 to-sky-300 text-blue-950 font-extrabold text-xs tracking-widest rounded-full shadow-md border-2 border-white flex items-center gap-1.5">
              <span>👑</span> OFFICIAL AWARD <span>👑</span>
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#172554] rounded-3xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(30,58,138,0.35)] border-4 border-sky-300 text-center">
            <div className="bg-gradient-to-br from-[#eff6ff] via-white to-[#dbeafe] rounded-2xl p-5 sm:p-6 border-2 border-dashed border-blue-400">
              <p className="text-[10px] sm:text-xs font-bold tracking-[0.25em] text-blue-500 uppercase mb-1">
                ★ PENGHARGAAN KHUSUS ★
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e3a8a] tracking-tight">
                SERTIFIKAT
              </h2>
              <div className="inline-block px-4 py-0.5 my-1 rounded-full bg-blue-600 text-white text-xs sm:text-sm font-bold tracking-wider shadow-xs">
                PEREMPUAN TERKUAT & TERBAIK
              </div>

              <p className="text-[11px] text-gray-500 uppercase tracking-widest mt-4 mb-1">
                Sertifikat ini dengan bangga diberikan kepada
              </p>

              <div className="my-2 py-2 border-b-2 border-blue-300 min-h-[68px] flex items-center justify-center px-1">
                <h3 className="font-brush text-2xl sm:text-3xl text-[#1d4ed8] tracking-wide leading-snug">
                  {typedName}
                  {!isDownloading && typedName.length < Array.from(RECIPIENT_NAME).length && (
                    <span className="inline-block w-0.5 h-6 sm:h-7 bg-blue-600 ml-1 animate-pulse align-middle" />
                  )}
                </h3>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed mt-3 px-1">
                Untuk Kurnia Ayu Aiza Safira wanita tangguh yang selalu berdiri tegak, sosok terbaik yang menerangi hari, hati terkuat di balik senyum hangat, dan mandiri dalam segala hal apapun yang menginspirasi setiap langkah.
              </p>

              <div className="flex items-center justify-between mt-6 pt-3 border-t border-blue-100 text-[10px] text-gray-500">
                <div className="text-left min-w-[100px]">
                  <p className="font-brush text-blue-900 text-base sm:text-lg leading-none min-h-[22px]">
                    {typedSignature}
                    {!isDownloading && typedName.length >= Array.from(RECIPIENT_NAME).length && (
                      <span className="inline-block w-0.5 h-4 bg-blue-900 ml-0.5 animate-pulse align-middle" />
                    )}
                  </p>
                  <p className="text-[9px] text-gray-400 mt-0.5">Panitia</p>
                </div>

                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 border-2 border-white shadow-md flex flex-col items-center justify-center text-amber-950 font-extrabold leading-none animate-wiggle">
                  <span className="text-xs">100%</span>
                  <span className="text-[7px] tracking-tighter">BEST GIRL</span>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-blue-900 text-xs">Berlaku Seumur Hidup</p>
                  <p className="text-[9px] text-gray-400">asal jadi WNI</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tombol Download Sertifikat */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={handleDownloadCertificate}
            disabled={isDownloading}
            className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-[#1d4ed8] via-blue-600 to-sky-500 text-white text-xs sm:text-sm font-bold shadow-lg hover:shadow-blue-300/50 hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isDownloading ? (
              <>
                <span className="animate-spin">⏳</span>
                <span>Menyimpan Sertifikat...</span>
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                <span>Download Sertifikat (PNG)</span>
              </>
            )}
          </button>
        </div>

        {/* Kotak Make a Wish */}
        <div className="mt-6 bg-white/95 rounded-3xl p-5 sm:p-6 shadow-xl border-2 border-sky-200 text-center">
          <div className="text-3xl mb-1 animate-bounce">🌠💙</div>
          <h3 className="text-lg font-extrabold text-[#1e3a8a]">Make a Wish ✨</h3>
          <p className="text-xs text-gray-500 mt-1 mb-4">
            Write down anything you wish for right now, my best girl!
          </p>

          {!wishSent ? (
            <form onSubmit={handleSendWish} className="flex flex-col gap-3">
              <textarea
                rows={3}
                value={wish}
                onChange={(e) => setWish(e.target.value)}
                placeholder="Type your wish here..."
                className="w-full rounded-2xl border-2 border-blue-100 p-3 text-xs sm:text-sm text-gray-700 focus:outline-none focus:border-blue-400 resize-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-blue-600 text-white text-xs sm:text-sm font-bold shadow hover:bg-blue-500 active:scale-95 transition-all cursor-pointer"
              >
                Send My Wish 💌
              </button>
            </form>
          ) : (
            <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
              <p className="text-xs font-bold text-blue-800 mb-1">Wish Saved! 🥰✨</p>
              <p className="text-xs italic text-gray-600 mb-3">&quot;{wish}&quot;</p>
              <p className="text-[11px] text-blue-600">
                Screenshot this and send it to me so I can make it come true! 💙
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}