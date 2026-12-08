import React, { useState, useEffect } from 'react';

const FULL_MESSAGE =
  'Hi, my favorite person.\nI just wanted to remind you how special you are to me and celebrate every second we have shared. Our time together has been a wonderful gift, full of laughs and moments I will always keep.\n\nEvery day talking to you is a new adventure and a reason to smile. Thank you for being the light that brightens my days.';

const CARDS = [
  { id: 1, title: 'Memory 1', bg: 'bg-rose-100', emoji: '🧸', img: '' },
  { id: 2, title: 'Memory 2', bg: 'bg-pink-100', emoji: '🐰', img: '' },
  { id: 3, title: 'Memory 3', bg: 'bg-amber-100', emoji: '🐱', img: '' },
  { id: 4, title: 'Memory 4', bg: 'bg-purple-100', emoji: '🌸', img: '' },
];

export default function LetterModal({ onClose }) {
  const [typedText, setTypedText] = useState('');
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    let idx = 0;
    const typer = setInterval(() => {
      idx += 1;
      setTypedText(FULL_MESSAGE.slice(0, idx));
      if (idx >= FULL_MESSAGE.length) clearInterval(typer);
    }, 30);
    return () => clearInterval(typer);
  }, []);

  useEffect(() => {
    const slider = setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % CARDS.length);
    }, 2500);
    return () => clearInterval(slider);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-[350px] sm:max-w-2xl bg-gradient-to-br from-[#fff5f7] to-[#ffe4e6] rounded-2xl shadow-2xl border border-white p-5 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 w-7 h-7 rounded-full bg-rose-400 text-white flex items-center justify-center text-xs font-bold shadow hover:bg-rose-500 cursor-pointer z-10"
        >
          ✕
        </button>

        <div className="flex flex-col sm:flex-row items-center gap-5 pt-3">
          <div className="w-full sm:w-3/5 bg-white/85 rounded-xl p-4 shadow-inner min-h-[190px] sm:min-h-[230px] text-left">
            <p className="text-xs sm:text-sm text-gray-700 font-serif leading-relaxed whitespace-pre-line">
              {typedText}
              <span className="inline-block w-0.5 h-3.5 bg-rose-500 ml-0.5 animate-pulse align-middle" />
            </p>
          </div>

          <div className="w-full sm:w-2/5 flex flex-col items-center">
            <div className="relative w-36 h-44 sm:w-40 sm:h-48">
              {CARDS.map((card, index) => {
                const offset = (index - activePhoto + CARDS.length) % CARDS.length;
                const translate =
                  offset === 0
                    ? 'translateX(0px) scale(1) rotate(0deg)'
                    : offset === 1
                    ? 'translateX(14px) scale(0.93) rotate(5deg)'
                    : 'translateX(26px) scale(0.86) rotate(10deg)';

                return (
                  <div
                    key={card.id}
                    onClick={() => setActivePhoto((prev) => (prev + 1) % CARDS.length)}
                    style={{
                      transform: translate,
                      zIndex: CARDS.length - offset,
                      opacity: offset > 2 ? 0 : 1,
                    }}
                    className={`absolute inset-0 ${card.bg} rounded-2xl shadow-md border-2 border-white flex flex-col items-center justify-center cursor-pointer transition-all duration-500 overflow-hidden`}
                  >
                    {card.img ? (
                      <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="text-4xl">{card.emoji}</span>
                        <span className="text-xs font-serif text-gray-600">{card.title}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[11px] text-gray-500 italic font-serif">tap card to swipe</p>
          </div>
        </div>
      </div>
    </div>
  );
}
