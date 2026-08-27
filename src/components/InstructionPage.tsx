import React from 'react';
import { Palette, Sparkles, Smile, Star, Heart } from 'lucide-react';

export const InstructionPage: React.FC = () => {
  const tips = [
    { icon: Palette, text: 'Pick your favourite colours!' },
    { icon: Sparkles, text: 'Stay inside the lines.' },
    { icon: Star, text: 'Use your imagination.' },
    { icon: Smile, text: 'Have fun!' },
    { icon: Heart, text: 'There are no wrong colours!' },
  ];

  return (
    <div
      id="page-instructions"
      className="w-full h-full flex flex-col justify-between p-8 sm:p-14 bg-white text-neutral-900 border-[6px] border-black rounded-xl select-none"
    >
      {/* Top Heading */}
      <div className="text-center pt-4">
        <h2
          id="instructions-title"
          className="text-3xl sm:text-5xl font-black tracking-tight text-black uppercase"
          style={{ letterSpacing: '0.04em' }}
        >
          LET'S COLOUR!
        </h2>
        <div className="w-24 h-1.5 bg-black mx-auto mt-3 rounded-full"></div>
      </div>

      {/* Center 5 Clear Bullet Points */}
      <div className="my-auto max-w-lg mx-auto w-full space-y-5 sm:space-y-6 px-4">
        {tips.map((tip, idx) => {
          const Icon = tip.icon;
          return (
            <div
              key={idx}
              id={`instruction-step-${idx + 1}`}
              className="flex items-center gap-4 sm:gap-6 p-3 sm:p-4 rounded-xl border-2 border-black/80 bg-neutral-50/70 shadow-sm"
            >
              <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full border-2 border-black flex items-center justify-center bg-white shrink-0">
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-black stroke-[2.5]" />
              </div>
              <p className="text-lg sm:text-2xl font-black text-black leading-snug">
                {tip.text}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bottom Crayon Outlines Graphic */}
      <div className="flex justify-center items-center gap-4 py-4">
        <svg viewBox="0 0 320 60" className="w-64 sm:w-80 h-14">
          {/* Crayon 1 */}
          <g transform="translate(10, 10)">
            <polygon points="0,20 18,0 36,20" fill="none" stroke="#000000" strokeWidth="3" />
            <rect x="0" y="20" width="36" height="24" rx="2" fill="none" stroke="#000000" strokeWidth="3" />
            <path d="M 6 32 L 30 32" stroke="#000000" strokeWidth="2" />
          </g>
          {/* Crayon 2 */}
          <g transform="translate(70, 10)">
            <polygon points="0,20 18,0 36,20" fill="none" stroke="#000000" strokeWidth="3" />
            <rect x="0" y="20" width="36" height="24" rx="2" fill="none" stroke="#000000" strokeWidth="3" />
            <path d="M 6 32 L 30 32" stroke="#000000" strokeWidth="2" />
          </g>
          {/* Crayon 3 */}
          <g transform="translate(130, 10)">
            <polygon points="0,20 18,0 36,20" fill="none" stroke="#000000" strokeWidth="3" />
            <rect x="0" y="20" width="36" height="24" rx="2" fill="none" stroke="#000000" strokeWidth="3" />
            <path d="M 6 32 L 30 32" stroke="#000000" strokeWidth="2" />
          </g>
          {/* Crayon 4 */}
          <g transform="translate(190, 10)">
            <polygon points="0,20 18,0 36,20" fill="none" stroke="#000000" strokeWidth="3" />
            <rect x="0" y="20" width="36" height="24" rx="2" fill="none" stroke="#000000" strokeWidth="3" />
            <path d="M 6 32 L 30 32" stroke="#000000" strokeWidth="2" />
          </g>
          {/* Crayon 5 */}
          <g transform="translate(250, 10)">
            <polygon points="0,20 18,0 36,20" fill="none" stroke="#000000" strokeWidth="3" />
            <rect x="0" y="20" width="36" height="24" rx="2" fill="none" stroke="#000000" strokeWidth="3" />
            <path d="M 6 32 L 30 32" stroke="#000000" strokeWidth="2" />
          </g>
        </svg>
      </div>

      <div className="text-center text-xs font-bold text-neutral-400">
        PAGE 3
      </div>
    </div>
  );
};
