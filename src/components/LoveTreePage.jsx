import React, { useState, useEffect, useMemo } from 'react';
import LetterModal from './LetterModal';
import GrowingTreeSvg from './GrowingTreeSvg';
import BestGirlCertificate from './BestGirlCertificate';

const START_DATE = new Date('2024-04-27T00:00:00');

export default function LoveTreePage() {
  const [stage, setStage] = useState('seed');
  const [showLetter, setShowLetter] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const ambientPetals = useMemo(() => {
    const shapes = ['🌸', '💮', '🩷', '🌷'];
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${(i * 5.6 + (i % 3) * 2) % 96}%`,
      size: 13 + (i % 4) * 4,
      duration: `${7 + (i % 5) * 1.8}s`,
      delay: `-${(i * 0.9).toFixed(1)}s`,
      emoji: shapes[i % shapes.length],
    }));
  }, []);

  useEffect(() => {
    const updateTimer = () => {
      const diff = Math.max(0, new Date() - START_DATE);
      setTimeElapsed({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        mins: Math.floor((diff / 60000) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    };
    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleStartTree = () => {
    if (stage !== 'seed') return;
    setStage('falling');
    setTimeout(() => setStage('growing'), 650);
    setTimeout(() => setStage('bloomed'), 1750);
    setTimeout(() => setStage('shifted'), 3400);
  };

  const isTreeGrowing = stage === 'growing' || stage === 'bloomed' || stage === 'shifted';
  const isBloomed = stage === 'bloomed' || stage === 'shifted';

  return (
    <div className="relative w-full min-h-dvh bg-gradient-to-b from-[#fff5f7] via-[#ffeef2] to-[#dbeafe] overflow-x-hidden select-none">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        {ambientPetals.map((p) => (
          <span
            key={p.id}
            style={{
              left: p.left,
              fontSize: `${p.size}px`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
            className="absolute -top-8 opacity-0 animate-petal-drift"
          >
            {p.emoji}
          </span>
        ))}
      </div>

      <section className="relative flex flex-col items-center justify-center min-h-dvh w-full px-4 py-10 z-20">
        {(stage === 'seed' || stage === 'falling') && (
          <div className="relative flex flex-col items-center justify-center h-[300px] w-full">
            <button
              type="button"
              onClick={handleStartTree}
              style={{
                transform: stage === 'falling' ? 'translateY(125px) scale(0.7)' : 'translateY(0px) scale(1)',
                transition: 'transform 0.65s cubic-bezier(0.55, 0.055, 0.675, 0.19)',
              }}
              className="group flex items-center gap-2.5 cursor-pointer focus:outline-none"
            >
              <svg viewBox="0 0 32 32" className={`w-8 h-8 fill-[#dc2626] drop-shadow-md ${stage === 'seed' ? 'animate-bounce' : ''}`}>
                <path d="M16 28.5C16 28.5 3 20.2 3 11.2C3 7.1 6.2 4 10.1 4C12.5 4 14.7 5.2 16 7.1C17.3 5.2 19.5 4 21.9 4C25.8 4 29 7.1 29 11.2C29 20.2 16 28.5 16 28.5Z" />
              </svg>
              <span className={`text-sm sm:text-base font-serif italic text-gray-600 border-b border-gray-400 pb-0.5 transition-opacity duration-300 ${stage === 'falling' ? 'opacity-0' : 'opacity-100'}`}>
                Click me, love
              </span>
            </button>

            <div className={`absolute bottom-4 w-64 sm:w-80 h-[1.5px] bg-gray-400/70 rounded-full transition-all duration-500 ${stage === 'falling' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`} />
          </div>
        )}

        {isTreeGrowing && (
          <div className="relative w-full max-w-4xl flex flex-col md:flex-row items-center justify-center min-h-[70dvh]">
            <div
              className={`flex flex-col items-center md:items-start text-center md:text-left relative z-30 transition-all duration-1000 ${
                stage === 'shifted'
                  ? 'opacity-100 translate-y-0 mb-6 md:mb-0 md:mr-10 pointer-events-auto'
                  : 'opacity-0 translate-y-6 pointer-events-none h-0 md:h-auto overflow-hidden'
              }`}
            >
              <button
                type="button"
                onClick={() => setShowLetter(true)}
                className="group relative z-30 pointer-events-auto flex items-center justify-center w-20 h-18 mb-4 cursor-pointer hover:scale-110 active:scale-95 transition-transform focus:outline-none"
              >
                <svg viewBox="0 0 32 32" className="w-full h-full fill-[#e11d48] drop-shadow-lg animate-pulse pointer-events-none">
                  <path d="M16 28.5C16 28.5 3 20.2 3 11.2C3 7.1 6.2 4 10.1 4C12.5 4 14.7 5.2 16 7.1C17.3 5.2 19.5 4 21.9 4C25.8 4 29 7.1 29 11.2C29 20.2 16 28.5 16 28.5Z" />
                </svg>
                <span className="absolute text-xs font-serif font-semibold text-white tracking-wide pb-1 pointer-events-none">
                  Letter
                </span>
              </button>

              <p className="text-sm sm:text-base font-serif italic text-gray-600 mb-1.5">
                Our time together...
              </p>
              <div className="flex flex-wrap items-baseline justify-center md:justify-start gap-1.5 font-serif text-gray-800">
                <span className="text-2xl sm:text-3xl font-bold">{timeElapsed.days}</span>
                <span className="text-xs text-gray-500 mr-1">days</span>
                <span className="text-2xl sm:text-3xl font-bold">{timeElapsed.hours}</span>
                <span className="text-xs text-gray-500 mr-1">hours</span>
                <span className="text-2xl sm:text-3xl font-bold">{timeElapsed.mins}</span>
                <span className="text-xs text-gray-500 mr-1">mins</span>
                <span className="text-2xl sm:text-3xl font-bold text-rose-600">{timeElapsed.secs}</span>
                <span className="text-xs text-gray-500">secs</span>
              </div>
            </div>

            <GrowingTreeSvg isGrowing={isTreeGrowing} isBloomed={isBloomed} isShifted={stage === 'shifted'} />
          </div>
        )}

        {stage === 'shifted' && (
          <div className="mt-4 flex flex-col items-center text-rose-500/80 animate-bounce">
            <span className="text-[11px] font-serif italic">scroll down for your award</span>
            <span className="text-sm">↓</span>
          </div>
        )}
      </section>

      {stage === 'shifted' && <BestGirlCertificate />}

      {showLetter && <LetterModal onClose={() => setShowLetter(false)} />}
    </div>
  );
}
