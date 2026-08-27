import React from 'react';
import { Star, Sparkles, CheckCircle2, Heart } from 'lucide-react';

export const BackCover: React.FC = () => {
  const highlights = [
    '30 Original High-Quality Animal Line Arts',
    'Thick Clean Outlines Easy for Little Hands',
    'Single-Sided Feel with Dedicated Animal Focus',
    'Designed for Crayons, Pencils & Markers',
    'Fun Drawing & Ownership Activity Pages',
  ];

  return (
    <div
      id="page-back-cover"
      className="relative w-full h-full flex flex-col justify-between p-8 sm:p-12 text-center select-none bg-gradient-to-b from-amber-50 via-sky-50 to-emerald-50 border-8 border-amber-300 rounded-2xl shadow-xl print:shadow-none print:border-8 print:border-amber-400"
      style={{ boxSizing: 'border-box' }}
    >
      {/* Top Heading */}
      <div className="pt-2">
        <span className="inline-block px-4 py-1 bg-amber-400 text-amber-950 font-extrabold text-xs sm:text-sm tracking-widest rounded-full uppercase mb-2 shadow-sm">
          Ages 3–6 Years
        </span>
        <h2
          id="back-cover-title"
          className="text-2xl sm:text-4xl lg:text-5xl font-black text-indigo-950 tracking-tight uppercase"
        >
          30 CUTE ANIMALS TO COLOUR!
        </h2>
        <div className="w-20 h-1.5 bg-rose-500 mx-auto mt-2 rounded-full"></div>
      </div>

      {/* Main Book Blurb / Description */}
      <div className="max-w-md mx-auto my-2 p-5 bg-white/90 rounded-2xl border-2 border-sky-200 shadow-sm">
        <p
          id="back-cover-desc"
          className="text-base sm:text-lg font-bold text-neutral-800 leading-relaxed"
        >
          "Explore the animal world with 30 cute and easy-to-colour illustrations! This fun colouring book helps children enjoy creative play while developing pencil control, creativity and fine motor skills."
        </p>
      </div>

      {/* Highlights checklist */}
      <div className="max-w-md mx-auto w-full text-left space-y-2 px-4 py-2">
        {highlights.map((h, i) => (
          <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold text-neutral-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{h}</span>
          </div>
        ))}
      </div>

      {/* Small Original Animal Outline Decorations */}
      <div className="flex justify-center items-center gap-4 sm:gap-8 my-2 py-1">
        {/* Outline 1: Lion */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 p-1.5 bg-white rounded-xl border-2 border-neutral-900 shadow-sm flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#000000" strokeWidth="4" />
            <circle cx="35" cy="45" r="5" fill="#000000" />
            <circle cx="65" cy="45" r="5" fill="#000000" />
            <polygon points="46,55 54,55 50,60" fill="#000000" />
            <path d="M 45 64 Q 50 70 55 64" fill="none" stroke="#000000" strokeWidth="3" />
          </svg>
        </div>

        {/* Outline 2: Frog */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 p-1.5 bg-white rounded-xl border-2 border-neutral-900 shadow-sm flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <ellipse cx="50" cy="60" rx="35" ry="25" fill="none" stroke="#000000" strokeWidth="4" />
            <circle cx="35" cy="38" r="16" fill="none" stroke="#000000" strokeWidth="4" />
            <circle cx="65" cy="38" r="16" fill="none" stroke="#000000" strokeWidth="4" />
            <circle cx="35" cy="38" r="6" fill="#000000" />
            <circle cx="65" cy="38" r="6" fill="#000000" />
            <path d="M 32 64 Q 50 78 68 64" fill="none" stroke="#000000" strokeWidth="3" />
          </svg>
        </div>

        {/* Outline 3: Panda */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 p-1.5 bg-white rounded-xl border-2 border-neutral-900 shadow-sm flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="30" cy="28" r="12" fill="#000000" />
            <circle cx="70" cy="28" r="12" fill="#000000" />
            <circle cx="50" cy="55" r="32" fill="none" stroke="#000000" strokeWidth="4" />
            <ellipse cx="40" cy="50" rx="8" ry="6" fill="#000000" />
            <ellipse cx="60" cy="50" rx="8" ry="6" fill="#000000" />
            <circle cx="40" cy="50" r="2" fill="#ffffff" />
            <circle cx="60" cy="50" r="2" fill="#ffffff" />
            <ellipse cx="50" cy="62" rx="6" ry="4" fill="#000000" />
            <path d="M 45 68 Q 50 72 55 68" fill="none" stroke="#000000" strokeWidth="2.5" />
          </svg>
        </div>

        {/* Outline 4: Koala */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 p-1.5 bg-white rounded-xl border-2 border-neutral-900 shadow-sm flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="26" cy="35" r="16" fill="none" stroke="#000000" strokeWidth="4" />
            <circle cx="74" cy="35" r="16" fill="none" stroke="#000000" strokeWidth="4" />
            <circle cx="50" cy="55" r="30" fill="none" stroke="#000000" strokeWidth="4" />
            <circle cx="38" cy="48" r="4" fill="#000000" />
            <circle cx="62" cy="48" r="4" fill="#000000" />
            <ellipse cx="50" cy="58" rx="8" ry="12" fill="#000000" />
            <path d="M 45 74 Q 50 78 55 74" fill="none" stroke="#000000" strokeWidth="2.5" />
          </svg>
        </div>
      </div>

      {/* ISBN / BARCODE Area - Clean blank rectangular box labelled ISBN / BARCODE (No fake barcode or ISBN) */}
      <div className="flex flex-col items-center pt-2">
        <div
          id="barcode-box"
          className="w-48 h-20 bg-white border-2 border-black rounded-lg flex flex-col items-center justify-center p-2 shadow-inner"
        >
          <span className="text-xs font-black text-neutral-600 tracking-wider">
            ISBN / BARCODE
          </span>
          <div className="w-36 h-8 border border-dashed border-neutral-300 rounded mt-1 flex items-center justify-center">
            <span className="text-[10px] font-bold text-neutral-400">
              Reserved for Print Label
            </span>
          </div>
        </div>
      </div>

      <div className="text-center text-xs font-bold text-neutral-400 pt-2">
        PAGE 36 (BACK COVER)
      </div>
    </div>
  );
};
